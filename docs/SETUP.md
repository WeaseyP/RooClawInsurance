# Project Scout-AU: Local Setup Guide

This document outlines the steps required to initialize the local environment for testing Project Scout-AU.

## 1. Environment Configuration

1. Copy the example environment file to create your local `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and provide your actual API keys (e.g., Anthropic, OpenAI) and SMTP credentials.

## 2. Backend Initialization (Python)

The backend handles the OpenClaw skill execution and web scraping.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```
3. Install the Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Install the Playwright browser binaries (Required for the hybrid AOM scraper fallback):
   ```bash
   playwright install
   ```

## 3. Frontend Initialization (Node.js)

The frontend serves the Next.js dashboard and manages the Master Profile UI.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the Node modules:
   ```bash
   npm install
   ```
3. *(Placeholder for DB setup)*: Initialize your local SQLite database using your preferred ORM (e.g., Prisma):
   ```bash
   # npx prisma migrate dev
   ```
4. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   The dashboard will be available at `http://localhost:3000`.

## 4. OpenClaw Orchestration

Ensure your local OpenClaw gateway is running (typically bound to `ws://127.0.0.1:18789`). Refer to the OpenClaw documentation for securing your execution nodes before initiating live web scraping tasks.
