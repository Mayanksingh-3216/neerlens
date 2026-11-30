from __future__ import annotations

from typing import Any

# DEVELOPMENT STARTER ONLY. Validate these values against the current official BIS
# IS 10500 text and all amendments before public/real-world use. This is NOT a
# complete implementation of IS 10500 and must not be used to certify water.
REFERENCE_SET: dict[str, dict[str, Any]] = {
    "ph": {
        "label": "pH",
        "unit": "pH units",
        "kind": "range",
        "minimum": 6.5,
        "maximum": 8.5,
        "display": "6.5–8.5",
        "explanation": "pH describes how acidic or alkaline the water is.",
    },
    "tds": {
        "label": "Total dissolved solids (TDS)",
        "unit": "mg/L",
        "kind": "upper_two_tiers",
        "acceptable": 500,
        "permissible": 2000,
        "display": "500 mg/L acceptable; 2,000 mg/L permissible in the absence of an alternate source",
        "explanation": "TDS estimates the amount of dissolved substances; it does not identify which substances are present.",
    },
    "fluoride": {
        "label": "Fluoride",
        "unit": "mg/L",
        "kind": "upper_two_tiers",
        "acceptable": 1.0,
        "permissible": 1.5,
        "display": "1.0 mg/L acceptable; 1.5 mg/L permissible in the absence of an alternate source",
        "explanation": "Fluoride is a chemical parameter that requires appropriate laboratory measurement.",
    },
    "nitrate": {
        "label": "Nitrate (as NO₃)",
        "unit": "mg/L",
        "kind": "upper_one_tier",
        "acceptable": 45,
        "display": "45 mg/L maximum",
        "explanation": "Nitrate is a chemical parameter; confirm the reported unit and basis before comparison.",
    },
}

STANDARD_LABEL = "IS 10500 starter reference set — verify current edition/amendments"


def _number(value: float) -> str:
    return f"{value:g}"


def compare_parameter(parameter: str, value: float) -> dict[str, Any]:
    key = parameter.lower().strip()
    reference = REFERENCE_SET.get(key)
    if reference is None:
        unassessed = {"iron": ("Iron", "mg/L"), "arsenic": ("Arsenic", "mg/L"),
                      "lead": ("Lead", "mg/L"), "hardness": ("Total hardness", "mg/L")}
        if key not in unassessed:
            raise ValueError(f"Unsupported parameter: {parameter}")
        label, unit = unassessed[key]
        if value < 0:
            raise ValueError(f"{label} cannot be negative")
        return {
            "parameter": key, "label": label, "value": value, "unit": unit,
            "status": "NOT_ASSESSED_NO_REFERENCE",
            "reference": "No validated comparison rule configured",
            "message": (
                "This reading is displayed from the report, but NeerLens does not yet "
                "apply a validated reference rule to it. Verify the unit, method and "
                "applicable current standard with a competent laboratory."
            ),
            "explanation": "Displayed for review only; no pass/fail conclusion is generated.",
        }
    if value < 0:
        raise ValueError(f"{reference['label']} cannot be negative")

    status: str
    message: str
    if reference["kind"] == "range":
        if reference["minimum"] <= value <= reference["maximum"]:
            status = "WITHIN_STATED_RANGE"
            message = f"The entered value is within the displayed range ({reference['display']})."
        else:
            status = "OUTSIDE_STATED_RANGE"
            message = f"The entered value is outside the displayed range ({reference['display']})."
    elif reference["kind"] == "upper_two_tiers":
        if value <= reference["acceptable"]:
            status = "WITHIN_ACCEPTABLE_LIMIT"
            message = f"The entered value is at or below {_number(reference['acceptable'])} {reference['unit']}."
        elif value <= reference["permissible"]:
            status = "ABOVE_ACCEPTABLE_WITHIN_PERMISSIBLE"
            message = f"The entered value is above the acceptable value but at or below {_number(reference['permissible'])} {reference['unit']}; check the applicable standard conditions."
        else:
            status = "ABOVE_DISPLAYED_PERMISSIBLE_LIMIT"
            message = f"The entered value is above the displayed permissible value of {_number(reference['permissible'])} {reference['unit']}."
    else:
        if value <= reference["acceptable"]:
            status = "WITHIN_STATED_LIMIT"
            message = f"The entered value is at or below {_number(reference['acceptable'])} {reference['unit']}."
        else:
            status = "ABOVE_STATED_LIMIT"
            message = f"The entered value is above the displayed limit of {_number(reference['acceptable'])} {reference['unit']}."

    return {
        "parameter": key,
        "label": reference["label"],
        "value": value,
        "unit": reference["unit"],
        "status": status,
        "reference": reference["display"],
        "message": message,
        "explanation": reference["explanation"],
    }


def get_reference_set() -> dict[str, Any]:
    return {
        "standard": STANDARD_LABEL, "parameters": REFERENCE_SET,
        "display_only_parameters": ["iron", "arsenic", "lead", "hardness"],
        "disclaimer": "Limited development reference set. Display-only parameters are not assessed. Not a complete standard implementation or water-safety certification.",
    }
