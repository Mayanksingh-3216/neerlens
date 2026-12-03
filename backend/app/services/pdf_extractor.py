from __future__ import annotations

import io
import re
from typing import Any

import pdfplumber

PARAMETER_PATTERNS = {
    "ph": re.compile(r"\bpH\s*[:=]?\s*(-?\d+(?:\.\d+)?)", re.IGNORECASE),
    "tds": re.compile(r"\bTDS\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "fluoride": re.compile(r"\bfluoride\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "nitrate": re.compile(r"\bnitrate\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "iron": re.compile(r"\b(?:total\s+iron|iron)\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "arsenic": re.compile(r"\barsenic\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "lead": re.compile(r"\blead\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
    "hardness": re.compile(r"\b(?:total\s+hardness|hardness)\s*[:=]?\s*(\d+(?:\.\d+)?)", re.IGNORECASE),
}
EXPECTED_UNITS = {
    "ph": {"ph", "ph units"},
    "tds": {"mg/l", "mg l-1"},
    "fluoride": {"mg/l", "mg l-1"},
    "nitrate": {"mg/l", "mg l-1"},
    "iron": {"mg/l", "mg l-1"},
    "arsenic": {"mg/l", "mg l-1"},
    "lead": {"mg/l", "mg l-1"},
    "hardness": {"mg/l", "mg l-1"},
}
UNIT_PATTERN = re.compile(
    r"(?i)(mg\s*/\s*l|mg\s+l-1|µg\s*/\s*l|μg\s*/\s*l|ug\s*/\s*l|ppm|NTU|pH(?:\s+units?)?)"
)


def _extract_unit(text: str, end: int) -> str | None:
    # Restrict unit lookup to the same extracted line so the next table row's
    # unit cannot accidentally be assigned to this parameter.
    remaining = text[end:]
    same_line_tail = (remaining.splitlines() or [""])[0][:32]
    match = UNIT_PATTERN.search(same_line_tail)
    return re.sub(r"\s+", "", match.group(1)) if match else None


def _try_ocr(page: Any) -> tuple[str | None, str | None]:
    try:
        import pytesseract
    except ImportError:
        return None, "Optional OCR package pytesseract is not installed."
    try:
        image = page.to_image(resolution=160).original
        text = pytesseract.image_to_string(image)
        return (text or None), (None if text and text.strip() else "OCR returned no text.")
    except Exception as exc:
        return None, (
            f"OCR could not run: {type(exc).__name__}. "
            "Install the Tesseract OCR engine and check its PATH."
        )


def extract_pdf_text(
    file_bytes: bytes,
    *,
    max_pages: int = 60,
    enable_ocr: bool = False,
) -> dict[str, Any]:
    try:
        with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
            page_count = len(pdf.pages)
            if page_count == 0:
                raise ValueError("The PDF contains no pages.")
            if page_count > max_pages:
                raise ValueError(
                    f"The PDF has {page_count} pages; the current limit is {max_pages} pages."
                )

            page_texts: list[tuple[int, str, str]] = []
            ocr_warnings: list[str] = []
            for page_number, page in enumerate(pdf.pages, start=1):
                extracted = page.extract_text() or ""
                extraction_method = "pdf_text"
                if not extracted.strip() and enable_ocr:
                    ocr_text, ocr_warning = _try_ocr(page)
                    if ocr_text:
                        extracted = ocr_text
                        extraction_method = "ocr"
                    elif ocr_warning:
                        ocr_warnings.append(f"Page {page_number}: {ocr_warning}")
                page_texts.append((page_number, extracted, extraction_method))
    except ValueError:
        raise
    except Exception as exc:
        raise ValueError(
            "The PDF could not be read. Try another PDF or enter the readings manually."
        ) from exc

    full_text = "\n".join(text for _, text, _ in page_texts)
    if not full_text.strip():
        warnings = ["No selectable text was found in this PDF."]
        warnings.extend(ocr_warnings)
        warnings.append(
            "Scanned-PDF OCR is optional and disabled by default. Enable it in backend "
            "configuration and install the Tesseract OCR engine to attempt OCR."
        )
        return {
            "text_found": False,
            "message": "No readable text was extracted. Use manual entry or configure optional OCR.",
            "candidates": {},
            "parameter_records": [],
            "warnings": warnings,
            "text_preview": "",
            "page_count": page_count,
            "extracted_characters": 0,
            "pages": [
                {
                    "page_number": number,
                    "extraction_method": method,
                    "text_found": bool(text.strip()),
                }
                for number, text, method in page_texts
            ],
        }

    occurrences: dict[str, list[dict[str, Any]]] = {
        key: [] for key in PARAMETER_PATTERNS
    }
    for page_number, page_text, extraction_method in page_texts:
        for key, pattern in PARAMETER_PATTERNS.items():
            for match in pattern.finditer(page_text):
                value = float(match.group(1))
                start = max(0, match.start() - 70)
                end = min(len(page_text), match.end() + 90)
                context = re.sub(r"\s+", " ", page_text[start:end]).strip()
                occurrences[key].append({
                    "value": value,
                    "unit_detected": _extract_unit(page_text, match.end()),
                    "page_number": page_number,
                    "extraction_method": extraction_method,
                    "source_context": context,
                })

    candidates: dict[str, float] = {}
    parameter_records: list[dict[str, Any]] = []
    warnings: list[str] = list(ocr_warnings)
    for key, matches in occurrences.items():
        if not matches:
            continue
        rounded_values = {round(item["value"], 10) for item in matches}
        conflicting = len(rounded_values) > 1
        representative = matches[0]
        unit_values = {item["unit_detected"] for item in matches if item["unit_detected"]}
        detected_unit = representative["unit_detected"]
        normalized_unit = detected_unit.lower().replace(" ", "") if detected_unit else None
        expected = EXPECTED_UNITS[key]
        compatible = (
            normalized_unit in {unit.lower().replace(" ", "") for unit in expected}
            if normalized_unit else None
        )

        if conflicting:
            warnings.append(
                f"{key}: found {len(matches)} occurrences with different values; manual review is required."
            )
        elif len(matches) > 1:
            warnings.append(
                f"{key}: found {len(matches)} occurrences. Verify the candidate against report context."
            )
        if normalized_unit and not compatible:
            warnings.append(
                f"{key}: detected unit '{detected_unit}' is not in the configured unit set. "
                "No automatic unit conversion is performed."
            )
        if not detected_unit:
            warnings.append(
                f"{key}: no unit was detected near the extracted value; verify the unit manually."
            )

        # Conflicts and incompatible units are never silently auto-selected.
        if not conflicting and compatible is not False:
            candidates[key] = representative["value"]

        parameter_records.append({
            "parameter": key,
            "value": None if conflicting else representative["value"],
            "unit_detected": detected_unit,
            "unit_occurrences": sorted(unit_values),
            "page_number": representative["page_number"],
            "page_numbers": sorted({item["page_number"] for item in matches}),
            "occurrence_count": len(matches),
            "occurrences": matches[:20],
            "conflicting_values": conflicting,
            "unit_compatible": compatible,
            "review_status": (
                "CONFLICTING_VALUES" if conflicting else
                "UNIT_REVIEW_REQUIRED" if compatible is False or not detected_unit else
                "REVIEW_REQUIRED"
            ),
        })

    page_summaries = [
        {
            "page_number": number,
            "extraction_method": method,
            "text_found": bool(text.strip()),
            "character_count": len(text),
            "text_excerpt": text[:1200],
        }
        for number, text, method in page_texts
    ]
    extracted_characters = len(full_text)

    # Extract explicitly labelled metadata as source text. Dates are not normalized.
    metadata_patterns = {
        "report_id": re.compile(r"^\s*Report\s*(?:ID|No\.?|Number|Reference)\s*(?:[:#-]\s*|\s+)(.+?)\s*$", re.I),
        "sample_id": re.compile(r"^\s*Sample\s*(?:ID|No\.?|Number)\s*(?:[:#-]\s*|\s+)(.+?)\s*$", re.I),
        "location": re.compile(r"^\s*(?:Sample\s*)?Location\s*(?:[:#-]\s*|\s+)(.+?)\s*$", re.I),
        "source_type": re.compile(r"^\s*(?:Sample\s*)?(?:Source|Water Source)\s*(?:[:#-]\s*|\s+)(.+?)\s*$", re.I),
        "sample_date": re.compile(r"^\s*(?:Sample Collection|Collection|Sampling|Sample) Date\s*(?:[:#-]\s*|\s+)(.+?)\s*$", re.I),
        "report_date": re.compile(r"^\s*(?:Report|Analysis|Issue) Date\s*(?:[:#-]\s*|\s+)(.+?)\s*$", re.I),
        "laboratory": re.compile(r"^\s*(?:Testing )?Laboratory(?: Name)?\s*(?:[:#-]\s*|\s+)(.+?)\s*$", re.I),
    }
    document_metadata: dict[str, str] = {}
    for line in full_text.splitlines():
        for field, pattern in metadata_patterns.items():
            match = pattern.match(line)
            if match and field not in document_metadata:
                document_metadata[field] = match.group(1).strip()

    return {
        "text_found": True,
        "message": (
            f"Extracted text from {page_count} page(s). Found {len(parameter_records)} of "
            f"{len(PARAMETER_PATTERNS)} parameter types. Review repeated values, units and "
            "page context before analysis; extraction is not verification."
        ),
        "candidates": candidates,
        "parameter_records": parameter_records,
        "warnings": warnings,
        "text_preview": full_text[:20000],
        "page_count": page_count,
        "extracted_characters": extracted_characters,
        "pages": page_summaries,
        "ocr_used": any(method == "ocr" for _, _, method in page_texts),
        "document_metadata": document_metadata,
    }
