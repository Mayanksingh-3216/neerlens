from app.services.bis_engine import compare_parameter
from app.services.evidence_engine import assess_evidence


def test_ph_inside_stated_range():
    result = compare_parameter("ph", 7.2)
    assert result["status"] == "WITHIN_STATED_RANGE"


def test_tds_between_acceptable_and_permissible():
    result = compare_parameter("tds", 800)
    assert result["status"] == "ABOVE_ACCEPTABLE_WITHIN_PERMISSIBLE"


def test_nitrate_above_limit():
    result = compare_parameter("nitrate", 50)
    assert result["status"] == "ABOVE_STATED_LIMIT"


def test_groundwater_adds_representativeness_caveat():
    evidence = assess_evidence({"source_type": "groundwater"}, {"ph": 7.0})
    assert any("does not establish" in item for item in evidence["caveats"])
