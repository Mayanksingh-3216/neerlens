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
    assert report["potability_assessment"]["status"] == "NOT_CONFIRMED_SAFE"


def test_pdf_extractor_finds_eight_parameters(monkeypatch):
    from app.services import pdf_extractor

    class FakePage:
        def extract_text(self):
            return "pH\\n7.2\\nTDS\\n420\\nFluoride\\n0.7\\nNitrate\\n18\\nIron\\n0.24\\nArsenic\\n0.008\\nLead\\n0.003\\nHardness\\n180"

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


def test_recent_reports_endpoint_validates_limit(client):
    assert client.get("/api/v1/reports?limit=0").status_code == 422
    assert client.get("/api/v1/reports?limit=51").status_code == 422
