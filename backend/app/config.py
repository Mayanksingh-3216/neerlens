from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "NeerLens API"
    environment: str = "development"
    mongodb_uri: str = ""
    mongodb_database: str = "neerlens"
    frontend_origins: str = "http://localhost:5173,http://127.0.0.1:5173"
    max_upload_mb: int = 8
    max_pdf_pages: int = 60
    enable_pdf_ocr: bool = False
    gemini_api_key: str = ""
    gemini_model: str = "gemini-3.1-flash-lite"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.frontend_origins.split(",") if origin.strip()]


settings = Settings()
