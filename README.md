# Project Scout-AU

Project Scout-AU is a local, agentic automation tool designed to streamline the process of acquiring and comparing Australian insurance quotes. By combining the OpenClaw orchestration framework with the Web Model Context Protocol (WebMCP), Scout-AU autonomously navigates complex, highly fortified insurance quotation portals, pre-filling data and fetching live quotes.

## Objective

To alleviate the user friction associated with navigating multiple, multi-step Australian insurance quotation flows (such as AAMI, Budget Direct, Youi, NRMA, and Allianz). The tool acts as a "Master Profile", ingesting consumer demographic, property, and motor asset telemetry, and executing autonomous search tasks via OpenClaw to retrieve the best value options on the market.

## Architecture Highlights

*   **Frontend**: Next.js App Router with Tailwind CSS for local UI, telemetry, and observability.
*   **State Management**: Local SQLite database to persist the "Master Profile" JSON schema and execution states.
*   **Agentic Orchestrator**: OpenClaw (running locally in a secured, sandboxed execution node).
*   **Web Interaction**: Hybrid Scraping Engine utilizing WebMCP (where supported) gracefully degrading to Playwright with Accessibility Object Model (AOM) parsing to bypass bot mitigation perimeters.
*   **Value Calculation Engine**: A backend logic module that calculates the "True Value" of an insurance policy by deducting the fiat-equivalent of immediate sign-up bonuses and long-tail retail/grocery points from the annualized premium.

## Setup Instructions

*(Note: These are boilerplate instructions for the skeleton structure).*

1. Clone the repository.
2. Ensure you have Node.js and Python 3.11+ installed.
3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```
4. Install backend agent dependencies:
   ```bash
   cd backend
   pip install -r requirements.txt
   ```
5. Initialize the local SQLite database.
6. Start the OpenClaw gateway and Next.js dashboard locally.

## Disclaimer

This is a proof-of-concept project designed for local execution. It requires proper configuration of OpenClaw permissions and proxy settings to navigate the bot-mitigation architectures of Australian financial institutions successfully.
