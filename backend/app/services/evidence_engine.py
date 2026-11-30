from __future__ import annotations

from typing import Any


def assess_evidence(payload: dict[str, Any], readings: dict[str, float]) -> dict[str, Any]:
    fields = [
        ("sample_date", "Sample date"),
        ("location", "Sample location"),
        ("source_type", "Water source type"),
        ("laboratory", "Laboratory / testing provider"),
        ("source_reference", "Original source reference"),
    ]
    checks = [
        {"key": key, "label": label, "status": "RECORDED" if payload.get(key) else "MISSING"}
        for key, label in fields
    ]
    checks.append({"key": "user_confirmed", "label": "Readings reviewed by user", "status": "CONFIRMED" if payload.get("user_confirmed") else "NOT_CONFIRMED"})
    core_parameters = {"ph", "tds", "fluoride", "nitrate"}
    core_count = len(core_parameters.intersection(readings))
    additional_count = len({"iron", "arsenic", "lead", "hardness"}.intersection(readings))
    checks.append({
        "key": "parameter_coverage", "label": "Parameter coverage",
        "status": "PARTIAL" if core_count < 4 else "CORE_4_OF_4_ENTERED",
        "detail": f"{core_count}/4 core parameters entered; {additional_count}/4 additional parameters entered",
    })

    caveats: list[str] = []
    if not payload.get("sample_date"):
        caveats.append("Sample date is missing; freshness cannot be assessed.")
    if not payload.get("location"):
        caveats.append("Sample location is missing; geographic relevance cannot be assessed.")
    if not payload.get("source_type"):
        caveats.append("Water source type is missing; this sample cannot be linked to a specific source type.")
    if not payload.get("laboratory"):
        caveats.append("Laboratory/testing-provider details were not supplied.")
    if not payload.get("user_confirmed"):
        caveats.append("Readings have not been confirmed by the user; review values and units before relying on this comparison.")
    source_type = (payload.get("source_type") or "").strip().lower()
    if source_type in {"groundwater", "borewell", "well"}:
        caveats.append("A groundwater sample does not establish the quality of water at a household tap or after storage/plumbing.")
    if core_count < 4:
        caveats.append("One or more core starter parameters are missing; this is not a complete drinking-water assessment.")
    if additional_count < 4:
        caveats.append("One or more additional report parameters are missing or were not extracted.")
    caveats.append("The current comparison set does not include microbiological testing; this report cannot confirm drinking-water safety.")

    return {
        "checks": checks,
        "caveats": caveats,
        "interpretation": "Evidence fields are descriptive checks, not a probability of safety and not a certified confidence score.",
    }
