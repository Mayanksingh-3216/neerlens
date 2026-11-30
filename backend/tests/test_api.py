import math

import pytest
from fastapi.testclient import TestClient

from pydantic import ValidationError

from app.config import settings
from app.main import app
from app.routes.api import AnalysisRequest


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        yield test_client


def test_health_reports_temporary_memory_storage(client):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"
    assert response.json()["storage"] == "memory"


def test_analysis_returns_comparisons_fingerprint_and_retrievable_report(client):
    response = client.post(
        "/api/v1/analysis",
        json={
            "location": "Ahmedabad (sample demo)",
            "source_type": "groundwater",
            "user_confirmed": True,
            "readings": {"ph": 7.2, "tds": 420, "fluoride": 0.7, "nitrate": 18},
        },
    )
    assert response.status_code == 200
    report = response.json()
    assert len(report["comparisons"]) == 4
    assert len(report["fingerprint_sha256"]) == 64
    assert "not a water-safety certificate" in report["notice"]

    fetched = client.get(f"/api/v1/reports/{report['report_id']}")
    assert fetched.status_code == 200
    assert fetched.json()["fingerprint_sha256"] == report["fingerprint_sha256"]


@pytest.mark.parametrize(
    "readings",
    [
        {},
        {"manganese": 0.01},
        {"ph": -0.1},
        {"ph": 1_000_001},
    ],
)
def test_analysis_rejects_invalid_readings(client, readings):
    response = client.post("/api/v1/analysis", json={"readings": readings})
    assert response.status_code == 422



def test_analysis_accepts_all_eight_report_parameters_and_marks_extended_values_unassessed(client):
    response = client.post("/api/v1/analysis", json={"readings": {
        "ph": 7.2, "tds": 420, "fluoride": 0.7, "nitrate": 18,
        "iron": 0.24, "arsenic": 0.008, "lead": 0.003, "hardness": 180,
    }})
    assert response.status_code == 200
    report = response.json()
    assert len(report["comparisons"]) == 8
    extended = [item for item in report["comparisons"] if item["parameter"] in {"iron", "arsenic", "lead", "hardness"}]
    assert len(extended) == 4
    assert all(item["status"] == "NOT_ASSESSED_NO_REFERENCE" for item in extended)
    assert report["potability_assessment"]["is_drinkable_confirmed"] is False
    assert report["potability_assessment"]["status"] == "INSUFFICIENT_INFORMATION"


def test_pdf_extractor_finds_eight_parameters(monkeypatch):
    from app.services import pdf_extractor

    class FakePage:
        def extract_text(self):
            return "pH\n7.2\nTDS\n420\nFluoride\n0.7\nNitrate\n18\nIron\n0.24\nArsenic\n0.008\nLead\n0.003\nHardness\n180"

    class FakePdf:
        pages = [FakePage()]
        def __enter__(self):
            return self
        def __exit__(self, *_args):
            return False

    monkeypatch.setattr(pdf_extractor.pdfplumber, "open", lambda _stream: FakePdf())
    result = pdf_extractor.extract_pdf_text(b"%PDF-demo")
    assert result["text_found"] is True
    assert result["candidates"] == {
        "ph": 7.2, "tds": 420, "fluoride": 0.7, "nitrate": 18,
        "iron": 0.24, "arsenic": 0.008, "lead": 0.003, "hardness": 180,
    }



def test_eight_parameter_report_returns_use_suitability_and_provenance_fields(client):
    response = client.post(
        "/api/v1/analysis",
        json={
            "readings": {
                "ph": 7.2, "tds": 420, "fluoride": 0.7, "nitrate": 18,
                "iron": 0.24, "arsenic": 0.008, "lead": 0.003, "hardness": 180,
            },
            "extraction": {
                "page_count": 3,
                "parameter_records": [
                    {"parameter": "arsenic", "page_number": 1, "value": 0.008}
                ],
            },
        },
    )
    assert response.status_code == 200
    report = response.json()
    assert len(report["comparisons"]) == 8
    assert report["potability_assessment"]["status"] == "INSUFFICIENT_INFORMATION"
    assert report["potability_assessment"]["is_drinkable_confirmed"] is False
    assert report["extraction"]["page_count"] == 3
    use_statuses = {item["key"]: item["status"] for item in report["water_use_assessment"]["uses"]}
    assert use_statuses["drinking"] == "NOT_ASSESSED_INSUFFICIENT_EVIDENCE"
    assert use_statuses["irrigation"] == "NOT_ASSESSED_INSUFFICIENT_EVIDENCE"


def test_flagged_parameter_blocks_drinking_and_cooking_recommendation(client):
    response = client.post("/api/v1/analysis", json={"readings": {"nitrate": 99}})
    assert response.status_code == 200
    report = response.json()
    assert report["potability_assessment"]["status"] == "POTENTIAL_CONCERN"
    uses = {item["key"]: item for item in report["water_use_assessment"]["uses"]}
    assert uses["drinking"]["status"] == "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN"
    assert uses["cooking"]["status"] == "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN"


def test_permissible_tier_is_conditional_not_automatic_failure(client):
    response = client.post("/api/v1/analysis", json={"readings": {"tds": 1500}})
    assert response.status_code == 200
    report = response.json()
    assert report["potability_assessment"]["status"] == "CONDITIONAL_REVIEW"
    uses = {item["key"]: item["status"] for item in report["water_use_assessment"]["uses"]}
    assert uses["drinking"] == "CONDITIONAL_FURTHER_CHECKS_REQUIRED"


def test_pdf_extractor_retains_repeated_values_as_conflicts(monkeypatch):
    from app.services import pdf_extractor

    class FakePage:
        def __init__(self, text):
            self.text = text
        def extract_text(self):
            return self.text

    class FakePdf:
        pages = [
            FakePage("pH 7.2 pH units\nTDS 420 mg/L\nIron 0.24 mg/L"),
            FakePage("TDS 610 mg/L\nArsenic 0.008 mg/L\nLead 0.003 mg/L\nHardness 180 mg/L"),
        ]
        def __enter__(self):
            return self
        def __exit__(self, *_args):
            return False

    monkeypatch.setattr(pdf_extractor.pdfplumber, "open", lambda _stream: FakePdf())
    result = pdf_extractor.extract_pdf_text(b"%PDF-demo")
    assert result["page_count"] == 2
    tds = next(item for item in result["parameter_records"] if item["parameter"] == "tds")
    assert tds["conflicting_values"] is True
    assert tds["page_numbers"] == [1, 2]
    assert "tds" not in result["candidates"]
    assert any("different values" in warning for warning in result["warnings"])


def test_pdf_extractor_reads_explicitly_labelled_document_metadata(monkeypatch):
    from app.services import pdf_extractor

    class FakePage:
        def extract_text(self):
            return (
                "Report ID NL-TEST-001\n"
                "Sample ID AHM-01\n"
                "Sample location Ahmedabad, Gujarat\n"
                "Sample source Groundwater / borewell\n"
                "Collection date 28 November 2026\n"
                "Analysis date 29 November 2026\n"
                "Laboratory NeerLens Demo Lab\n"
                "pH 7.2 pH\n"
            )

    class FakePdf:
        pages = [FakePage()]
        def __enter__(self):
            return self
        def __exit__(self, *_args):
            return False

    monkeypatch.setattr(pdf_extractor.pdfplumber, "open", lambda _stream: FakePdf())
    result = pdf_extractor.extract_pdf_text(b"%PDF-demo")
    assert result["document_metadata"] == {
        "report_id": "NL-TEST-001",
        "sample_id": "AHM-01",
        "location": "Ahmedabad, Gujarat",
        "source_type": "Groundwater / borewell",
        "sample_date": "28 November 2026",
        "report_date": "29 November 2026",
        "laboratory": "NeerLens Demo Lab",
    }
    assert result["candidates"]["ph"] == 7.2
    assert result["parameter_records"][0]["unit_detected"] == "pH"


def test_pdf_extractor_does_not_convert_microgram_values_to_mg_l(monkeypatch):
    from app.services import pdf_extractor

    class FakePage:
        def extract_text(self):
            return "Arsenic 8 ug/L"

    class FakePdf:
        pages = [FakePage()]
        def __enter__(self):
            return self
        def __exit__(self, *_args):
            return False

    monkeypatch.setattr(pdf_extractor.pdfplumber, "open", lambda _stream: FakePdf())
    result = pdf_extractor.extract_pdf_text(b"%PDF-demo")
    assert "arsenic" not in result["candidates"]
    arsenic = next(item for item in result["parameter_records"] if item["parameter"] == "arsenic")
    assert arsenic["unit_compatible"] is False
    assert arsenic["review_status"] == "UNIT_REVIEW_REQUIRED"


def test_pdf_extractor_enforces_configured_page_limit(monkeypatch):
    from app.services import pdf_extractor

    class FakePdf:
        pages = [object(), object()]
        def __enter__(self):
            return self
        def __exit__(self, *_args):
            return False

    monkeypatch.setattr(pdf_extractor.pdfplumber, "open", lambda _stream: FakePdf())
    with pytest.raises(ValueError, match="current limit"):
        pdf_extractor.extract_pdf_text(b"%PDF-demo", max_pages=1)


def test_pdf_upload_rejects_non_pdf_content_type(client):
    response = client.post(
        "/api/v1/reports/extract",
        files={"file": ("report.png", b"not a pdf", "image/png")},
    )
    assert response.status_code == 415


def test_pdf_upload_rejects_invalid_pdf_header(client):
    response = client.post(
        "/api/v1/reports/extract",
        files={"file": ("report.pdf", b"not a pdf", "application/pdf")},
    )
    assert response.status_code == 422
    assert "PDF header" in response.json()["detail"]


def test_pdf_upload_enforces_size_limit(client, monkeypatch):
    monkeypatch.setattr(settings, "max_upload_mb", 0)
    response = client.post(
        "/api/v1/reports/extract",
        files={"file": ("large.pdf", b"%PDF-1.4", "application/pdf")},
    )
    assert response.status_code == 413


@pytest.mark.parametrize("value", [math.nan, math.inf, -math.inf, True, "7.2"])
def test_analysis_model_rejects_non_finite_and_non_numeric_values(value):
    with pytest.raises(ValidationError):
        AnalysisRequest.model_validate({"readings": {"ph": value}})


def test_analysis_accepts_readings_without_optional_metadata(client):
    response = client.post("/api/v1/analysis", json={"readings": {"ph": 7.2}})
    assert response.status_code == 200
    evidence = response.json()["evidence"]
    assert any(item["key"] == "source_type" and item["status"] == "MISSING" for item in evidence["checks"])


def test_recent_reports_endpoint_returns_newly_created_report(client):
    created = client.post("/api/v1/analysis", json={"readings": {"ph": 7.2}})
    assert created.status_code == 200
    report_id = created.json()["report_id"]

    response = client.get("/api/v1/reports?limit=5")
    assert response.status_code == 200
    assert any(item["report_id"] == report_id for item in response.json()["reports"])




def test_report_can_be_deleted_from_memory_history(client):
    created = client.post("/api/v1/analysis", json={"readings": {"ph": 7.2}})
    assert created.status_code == 200
    report_id = created.json()["report_id"]

    deleted = client.delete(f"/api/v1/reports/{report_id}")
    assert deleted.status_code == 200
    assert deleted.json() == {"deleted": True, "report_id": report_id}
    assert client.get(f"/api/v1/reports/{report_id}").status_code == 404
    assert client.delete(f"/api/v1/reports/{report_id}").status_code == 404


def test_recent_reports_endpoint_validates_limit(client):
    assert client.get("/api/v1/reports?limit=0").status_code == 422
    assert client.get("/api/v1/reports?limit=51").status_code == 422
