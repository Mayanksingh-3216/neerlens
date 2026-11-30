from __future__ import annotations

import logging
from typing import Any

try:
    from pymongo import MongoClient
except ImportError:  # Local fallback while the optional Mongo driver is not installed.
    MongoClient = None  # type: ignore[assignment,misc]

from app.config import settings

logger = logging.getLogger(__name__)
_client = None
_collection = None
_memory_reports: dict[str, dict[str, Any]] = {}


def connect() -> None:
    """Connect to MongoDB when configured; otherwise use local in-memory storage."""
    global _client, _collection
    if not settings.mongodb_uri:
        logger.info("MONGODB_URI is empty; using temporary in-memory report storage.")
        return
    if MongoClient is None:
        logger.warning("PyMongo is not installed; using in-memory storage.")
        return
    try:
        _client = MongoClient(settings.mongodb_uri, serverSelectionTimeoutMS=5000)
        _client.admin.command("ping")
        _collection = _client[settings.mongodb_database]["reports"]
        logger.info("Connected to MongoDB database '%s'.", settings.mongodb_database)
    except Exception as exc:  # Keep local development usable; surface mode in health endpoint.
        logger.warning("MongoDB connection failed; using in-memory storage: %s", exc)
        _client = None
        _collection = None


def close() -> None:
    global _client, _collection
    if _client is not None:
        _client.close()
    _client = None
    _collection = None


def storage_mode() -> str:
    return "mongodb" if _collection is not None else "memory"


def save_report(document: dict[str, Any]) -> None:
    if _collection is not None:
        _collection.replace_one({"report_id": document["report_id"]}, document, upsert=True)
    else:
        _memory_reports[document["report_id"]] = document


def get_report(report_id: str) -> dict[str, Any] | None:
    if _collection is not None:
        result = _collection.find_one({"report_id": report_id}, {"_id": False})
        return result
    return _memory_reports.get(report_id)


def list_reports(limit: int = 10) -> list[dict[str, Any]]:
    """Return the newest saved report records without exposing MongoDB internals."""
    safe_limit = max(1, min(int(limit), 50))
    if _collection is not None:
        return list(
            _collection.find({}, {"_id": False})
            .sort("created_at", -1)
            .limit(safe_limit)
        )
    return sorted(
        _memory_reports.values(),
        key=lambda document: document.get("created_at", ""),
        reverse=True,
    )[:safe_limit]


def delete_report(report_id: str) -> bool:
    """Delete a saved report record from the configured store."""
    if _collection is not None:
        result = _collection.delete_one({"report_id": report_id})
        return result.deleted_count > 0
    return _memory_reports.pop(report_id, None) is not None
