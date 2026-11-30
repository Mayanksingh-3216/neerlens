from __future__ import annotations

from typing import Any

CONCERN_STATUSES = {
    "ABOVE_DISPLAYED_PERMISSIBLE_LIMIT",
    "ABOVE_STATED_LIMIT",
    "OUTSIDE_STATED_RANGE",
}
CONDITIONAL_STATUSES = {"ABOVE_ACCEPTABLE_WITHIN_PERMISSIBLE"}
UNASSESSED_STATUS = "NOT_ASSESSED_NO_REFERENCE"


def assess_water_uses(comparisons: list[dict[str, Any]]) -> dict[str, Any]:
    """Return evidence-bounded use guidance; never certify potability."""
    flagged = [item for item in comparisons if item.get("status") in CONCERN_STATUSES]
    conditional = [item for item in comparisons if item.get("status") in CONDITIONAL_STATUSES]
    unassessed = [item for item in comparisons if item.get("status") == UNASSESSED_STATUS]
    if flagged:
        overall_status = "POTENTIAL_CONCERN"
        title = "Potential water-quality concern detected"
        message = (
            "At least one parameter is outside its configured stated or displayed permissible "
            "limit. Do not assume the water is suitable for drinking or cooking. Use a known "
            "reliable alternative for those purposes while a competent laboratory or local "
            "authority reviews the result."
        )
    elif conditional:
        overall_status = "CONDITIONAL_REVIEW"
        title = "Conditional result — further review is required"
        message = (
            "One or more readings are above an acceptable value but within a displayed "
            "permissible value under stated conditions. This is not an automatic pass. "
            "Confirm whether the standard's conditions apply and seek competent review."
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
    conditional_names = [item.get("label", item.get("parameter", "Unknown")) for item in conditional]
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
            detail = reason + " A configured comparison is outside its displayed limit: " + (
                ", ".join(flagged_names) or "one or more parameters"
            ) + "."
        elif key in {"drinking", "cooking"} and conditional:
            status = "CONDITIONAL_FURTHER_CHECKS_REQUIRED"
            detail = reason + " Confirm the applicable permissible-limit conditions for: " + (
                ", ".join(conditional_names) or "one or more parameters"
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
        "conditional_parameters": conditional_names,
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
