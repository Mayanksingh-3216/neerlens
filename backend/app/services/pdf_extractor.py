from __future__ import annotations

import io
import re
from typing import Any

import pdfplumber

# The first textual occurrence is returned for each recognized parameter.
# Extracted candidates are not verified measurements; users must review units and pages.
PATTERNS = {
    # First textual candidate only; units, provenance and result context need human review.
    "ph": re.compile(r"\bpH\s*[:=]?\s*(-?\d+(?:\.\d+)?)", re.IGNORECASE),
    "tds": re.compile(r"\bTDS\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "fluoride": re.compile(r"\bfluoride\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "nitrate": re.compile(r"\bnitrate\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "iron": re.compile(r"\b(?:total\s+iron|iron)\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "arsenic": re.compile(r"\barsenic\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "lead": re.compile(r"\blead\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "hardness": re.compile(r"\b(?:total\s+hardness|hardness)\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
}


def extract_pdf_text(file_bytes: bytes) -> dict[str, Any]:
    try:
        with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
            page_count = len(pdf.pages)
            text = "\n".join(page.extract_text() or "" for page in pdf.pages)
    except Exception as exc:
        raise ValueError("The PDF could not be read. Try another PDF or enter the readings manually.") from exc

    if not text.strip():
        return {
            "text_found": False,
            "message": "No selectable text found. This may be a scanned PDF; use manual entry for now. OCR is planned for a later build step.",
            "candidates": {},
            "text_preview": "",
            "page_count": page_count,
            "extracted_characters": 0,
        }

    candidates: dict[str, float] = {}
    for key, pattern in PATTERNS.items():
        match = pattern.search(text)
        if match:
            candidates[key] = float(match.group(1))

    return {
        "text_found": True,
        "message": (
            f"Text extracted from {page_count} page(s). Found {len(candidates)} of "
            f"{len(PATTERNS)} supported parameter candidates. Review every value and unit; "
            "extraction is not verification."
        ),
        "candidates": candidates,
        "text_preview": text[:5000],
        "page_count": page_count,
        "extracted_characters": len(text),
    }
