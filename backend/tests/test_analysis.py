import pytest

from app.services.bis_engine import compare_parameter
from app.services.evidence_engine import assess_evidence


def test_ph_inside_stated_range():
    result = compare_parameter("ph", 7.2)
    assert result["status"] == "WITHIN_STATED_RANGE"


@pytest.mark.parametrize("value", [6.5, 8.5])
def test_ph_inclusive_boundaries(value):
    assert compare_parameter("ph", value)["status"] == "WITHIN_STATED_RANGE"


@pytest.mark.parametrize("value", [6.49, 8.51])
def test_ph_outside_boundaries(value):
    assert compare_parameter("ph", value)["status"] == "OUTSIDE_STATED_RANGE"


def test_tds_between_acceptable_and_permissible():
    result = compare_parameter("tds", 800)
    assert result["status"] == "ABOVE_ACCEPTABLE_WITHIN_PERMISSIBLE"


def test_tds_above_displayed_permissible_limit():
    result = compare_parameter("tds", 2001)
    assert result["status"] == "ABOVE_DISPLAYED_PERMISSIBLE_LIMIT"


def test_fluoride_above_permissible_limit():
    result = compare_parameter("fluoride", 1.6)
    assert result["status"] == "ABOVE_DISPLAYED_PERMISSIBLE_LIMIT"


def test_nitrate_above_limit():
    result = compare_parameter("nitrate", 50)
    assert result["status"] == "ABOVE_STATED_LIMIT"


@pytest.mark.parametrize("parameter", ["iron", "arsenic", "lead", "hardness"])
def test_extended_parameters_are_displayed_without_unverified_reference(parameter):
    result = compare_parameter(parameter, 0.01)
    assert result["status"] == "NOT_ASSESSED_NO_REFERENCE"
    assert result["reference"] == "No validated comparison rule configured"


def test_unknown_parameter_is_rejected():
    with pytest.raises(ValueError, match="Unsupported parameter"):
        compare_parameter("manganese", 0.01)


def test_negative_parameter_is_rejected():
    with pytest.raises(ValueError, match="cannot be negative"):
        compare_parameter("tds", -1)


def test_groundwater_adds_representativeness_caveat():
    evidence = assess_evidence({"source_type": "groundwater"}, {"ph": 7.0})
    assert any("does not establish" in item for item in evidence["caveats"])


def test_evidence_is_not_a_safety_score():
    evidence = assess_evidence({}, {"ph": 7.0})
    assert "not a probability of safety" in evidence["interpretation"]
