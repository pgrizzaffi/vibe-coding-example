$ErrorActionPreference = "Stop"

if (-not (Test-Path ".env")) {
    throw "Missing .env file. Copy .env.example to .env and set the required values."
}

npm test
