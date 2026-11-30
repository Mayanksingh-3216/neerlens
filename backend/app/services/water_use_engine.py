from __future__ import annotations

from typing import Any

FLAGGED_STATUSES = {
    "ABOVE_ACCEPTABLE_WITHIN_PERMISSIBLE",
    "ABOVE_DISPLAYED_PERMISSIBLE_LIMIT",
    "ABOVE_STATED_LIMIT",
    "OUTSIDE_STATED_RANGE",
}
UNASSESSED_STATUS = "NOT_ASSESSED_NO_REFERENCE"


def assess_water_uses(comparisons: list[dict[str, Any]]) -> dict[str, Any]:
    """Return evidence-bounded use guidance; never certify potability."""
    flagged = [item for item in comparisons if item.get("status") in FLAGGED_STATUSES]
    unassessed = [item for item in comparisons if item.get("status") == UNASSESSED_STATUS]
    if flagged:
        overall_status = "POTENTIAL_CONCERN"
        title = "Potential water-quality concern detected"
        message = (
            "At least one parameter with a configured comparison rule needs attention. "
            "Do not assume the water is suitable for drinking or cooking. Use a known "
            "reliable alternative for those purposes while a competent laboratory or "
            "local authority reviews the result."
        )
    elif unassessed:
        overall_status = "INSUFFICIENT_INFORMATION"
        title = "Insufficient evidence to assess drinking-water suitability"
        message = (
            "Some detected parameters do not yet have validated NeerLens comparison rules. "
            "The current report also does not include the required microbiological and full "
            "standard assessment. No conclusion that the water is drinkable can be made."
        )
    else:
        overall_status = "SAFETY_UNVERIFIED"
        title = "No flagged result among assessed parameters — safety unverified"
        message = (
            "No configured comparison was flagged, but this limited screen is not a full "
            "drinking-water assessment. Microbiological testing and the complete applicable "
            "standard have not been verified. Do not treat this result as proof of potability."
        )

    flagged_names = [item.get("label", item.get("parameter", "Unknown")) for item in flagged]
    missing_tests = [
        "Microbiological indicators (including E. coli / thermotolerant coliforms)",
        "Additional parameters required by the applicable current standard and source context",
    ]
    if unassessed:
        missing_tests.append(
            "Validated comparison criteria for: " + ", ".join(
                item.get("label", item.get("parameter", "unknown")) for item in unassessed
            )
        )

    use_specs = [
        ("drinking", "Drinking", "A complete potable-water chemical and microbiological assessment is not configured."),
        ("cooking", "Cooking", "Cooking water needs appropriate drinking-water quality evidence; heating does not remove many dissolved chemicals."),
        ("bathing", "Bathing and personal hygiene", "No use-specific exposure criteria or complete chemistry/microbiology assessment is configured."),
        ("irrigation", "Irrigation", "Crop and soil suitability needs parameters such as salinity, sodicity and crop-specific criteria; these are not assessed here."),
        ("livestock", "Livestock", "Suitability depends on animal species, life stage, exposure and relevant water-quality criteria; these are not assessed here."),
        ("industrial", "Industrial / process use", "Requirements depend on the process and equipment; no process-specific specification is supplied."),
        ("cleaning", "Cleaning / other non-potable use", "Non-potable use is not automatically suitable; exposure, materials and intended task still matter."),
    ]
    uses: list[dict[str, Any]] = []
    for key, label, reason in use_specs:
        if key in {"drinking", "cooking"} and flagged:
            status = "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN"
            detail = reason + " A configured comparison is flagged: " + (
                ", ".join(flagged_names) or "one or more parameters"
            ) + "."
        else:
            status = "NOT_ASSESSED_INSUFFICIENT_EVIDENCE"
            detail = reason
        uses.append({
            "key": key,
            "label": label,
            "status": status,
            "reason": detail,
            "missing_evidence": missing_tests,
        })

    return {
        "overall_status": overall_status,
        "title": title,
        "message": message,
        "is_drinkable_confirmed": False,
        "flagged_parameters": flagged_names,
        "unassessed_parameters": [
            item.get("label", item.get("parameter", "Unknown")) for item in unassessed
        ],
        "missing_tests": missing_tests,
        "uses": uses,
        "notice": (
            "Educational evidence screen only. NeerLens is not an accredited laboratory "
            "or water-safety certification service and cannot certify any water use."
        ),
    }
