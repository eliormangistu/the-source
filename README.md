# THE SOURCE

THE SOURCE is a fragrance discovery and recommendation platform designed to help users explore fragrances through structured information, intelligent content processing, and personalized discovery experiences.

## Project Overview

THE SOURCE aims to provide a structured fragrance knowledge platform, combining fragrance data, content management, and AI-powered capabilities.

## Architecture

```text
Frontend
   |
   v
FastAPI Backend
   |
   +---- PostgreSQL
   |
   +---- Redis
   |
   +---- Contentful
   |
   +---- Google Gemini
   |
   +---- Cloudinary
```

## Technology Stack

### Backend
- Python 3.12
- FastAPI
- SQLAlchemy 2
- Alembic
- Pydantic 2
- PostgreSQL 16
- Redis 7

### Integrations
- Contentful
- Google Gemini
- Google Authentication
- Cloudinary
- Have I Been Pwned
- Resend

### Development
- Docker
- Docker Compose
- Pytest
- Ruff

## Repository Structure

```text
the-source/
├── backend/
│   ├── alembic/
│   ├── app/
│   │   ├── api/
│   │   ├── cache/
│   │   ├── constants/
│   │   ├── core/
│   │   ├── db/
│   │   ├── ingestion/
│   │   ├── integrations/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── validations/
│   │   └── workers/
│   ├── config/
│   ├── data/
│   ├── scripts/
│   ├── tests/
│   ├── requirements.txt
│   └── requirements-dev.txt
├── docker-compose.yml
└── README.md
```

## Prerequisites

- Python 3.12+
- Docker Desktop
- PostgreSQL 16
- Redis 7

## Environment Configuration

Create a local environment file based on the example:

```powershell
Copy-Item backend\.env.example backend\.env
```

Configure the required environment variables and integration credentials.

Never commit real credentials or secrets.

## Local Development

### 1. Start Infrastructure

From the repository root:

```powershell
docker compose --env-file backend/.env up -d postgres redis
```

### 2. Create Python Virtual Environment

```powershell
cd backend

py -3.12 -m venv .venv

.\.venv\Scripts\Activate.ps1
```

### 3. Install Dependencies

```powershell
python -m pip install --upgrade pip

pip install -r requirements-dev.txt
```

### 4. Run Database Migrations

```powershell
alembic upgrade head
```

### 5. Start Backend

```powershell
uvicorn app.main:app --reload
```

API:

http://127.0.0.1:8000

Interactive API documentation:

http://127.0.0.1:8000/docs

## Validation

Run tests:

```powershell
pytest
```

Run lint:

```powershell
ruff check app tests
```

Check dependency consistency:

```powershell
pip check
```

## Security

- Keep secrets in environment variables.
- Never commit `.env` files.
- Use secure authentication and password hashing.
- Validate external inputs.
- Keep production credentials separate from development credentials.