from pydantic import BaseModel
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "NiveshNest API"
    environment: str = "development"
    allowed_official_domains: list[str] = [
        "gov.in",
        "nic.in",
        "india.gov.in",
        "indiapost.gov.in",
        "nsiindia.gov.in",
    ]

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
