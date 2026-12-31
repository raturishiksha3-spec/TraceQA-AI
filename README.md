# TraceQA AI

An AI-powered software quality assurance platform for test case generation, requirement traceability, defect management, and testing analytics.

## Project Overview

TraceQA AI aims to help software developers and quality assurance teams streamline testing through AI-assisted test case generation and requirement tracking.

## Planned Features

- Role-based authentication
- Project and requirement management
- AI-powered test case generation
- Manual test execution tracking and defect management
- Requirement coverage and testing analytics dashboard

## AI Integration

The Gemini API will analyse software requirements and generate structured test cases, including positive, negative and edge-case scenarios for human review.

## Technology Stack

- Frontend: React.js and Tailwind CSS
- Backend: FastAPI
- Database: PostgreSQL
- Authentication: JWT
- AI Integration: Gemini API
- Deployment: Vercel and Render

## Project Structure

- frontend/ — Frontend application
- backend/ — Backend application

## Local frontend setup

Requires Node.js 20.19+ (20.x) or 22.12+ and npm.

```bash
git clone https://github.com/raturishiksha3-spec/TraceQA-AI.git
cd TraceQA-AI/frontend
npm ci
npm run dev
```

Open the localhost URL printed in the terminal. Run `npm run build` to compile the production bundle.

The Week 2 frontend includes Home, Dashboard, Requirements and Login routes, responsive navigation and reusable Navbar, Hero, Card and Footer components. All dashboard and requirement records are illustrative. The login form is a frontend demo only. Backend, persistent authentication and Gemini API integration are planned for later development.

## AI assistance

ChatGPT assisted with frontend scaffolding, component implementation and code checks. The design was prepared in Figma with AI-assisted wireframe support. The implementation was checked using a production build and browser tests at 1920, 390 and 320 pixel viewport widths. Review and verify the work locally before submission.

## Project Status

Week 1 — Project planning and repository initialization.

Week 2 — Frontend foundations (React, Vite, Tailwind CSS).

## Developer

Shiksha Raturi

TBI-GEU Winter Internship Program 2026
