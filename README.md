# i2e Sales Intelligence Platform (SIP) - Prototype

This is a lightweight, frontend-only prototype of the SIP platform built for internal management demonstration purposes.

## 🚀 Purpose
The goal of this prototype is to showcase the core user interface and user flows of the Sales Intelligence Platform without requiring any backend infrastructure. It demonstrates how leads are scored, filtered, and presented to the sales team.

## ✨ Features Included
- **Dashboard Page**: View a prioritized list of companies with dynamic sorting and filtering by industry.
- **Lead Details Page**: Inspect the AI-driven scoring breakdown (Fit, Decision Power, Readiness) and read static justifications based on business signals.
- **Company Profile**: Explore basic firmographic data, tech stack, and i2e service alignment.
- **Decision Makers**: View identified contacts and their seniority levels.
- **Settings**: Review the read-only scoring weightages that drive the algorithm.

## 🚫 Features Excluded (By Design)
This is strictly a UI prototype. The following components are explicitly excluded:
- **No Backend or APIs**: There is no FastAPI, Node.js, or external API integration.
- **No Real Data**: All information is sourced from local, static JSON files (`src/data/*.json`).
- **No Database**: No PostgreSQL, MongoDB, or any other persistence layer. State is held in React component state only (e.g., status changes revert on refresh).
- **No Authentication**: No login or SSO mechanism (e.g., Azure AD) is implemented.
- **No LLMs/AI**: The justification summaries are generated using simple frontend rule-based logic (`src/utils/scoring.js`), not actual LLM calls.

## 🛠️ Tech Stack
- React 18
- Vite
- React Router (for navigation)
- Tailwind CSS (for styling)
- Lucide React (for icons)

## 📦 How to Run

1. Ensure you have Node.js installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the displayed `localhost` URL in your browser.
