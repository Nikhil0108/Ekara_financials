Ekara Financials 💰
Hyper-Personalized Finance Platform (Full-Stack Rebuild)

Ekara Financials is a secure, scalable, and intelligent personal finance management platform built specifically for the Indian market.
This repository contains the full-stack rebuild of Ekara Financials, transforming a frontend prototype into a production-ready system with real-time financial intelligence, net-worth tracking, and AI-driven recommendations.

🚀 Key Highlights
  📊 Real-Time Financial Dashboard
  💼 Net Worth Tracking (Assets – Liabilities)
  🧠 AI-Driven Financial Insights & Danger Alerts
  🎯 Goal Tracking with SIP Calculations
  🛍️ Personalized Financial Product Marketplace
  🔐 Secure JWT-Based Authentication
  🇮🇳 Designed for Indian Users & Financial Context

🧾 Project Scope
This rebuild focuses on:
  Migrating all frontend-only logic to a persistent backend
  Introducing Financial Health Scoring
  Implementing Behavior Tracking & AI Insight Engine
  Delivering production-grade performance and security
  The existing React prototype is treated as the final UI/UX benchmark.

🛠️ Technology Stack
  Frontend
  React 18+
  Redux / Zustand (State Management)
  Tailwind CSS
  lucide-react (Icons)

Backend
  Node.js
  Express.js
  REST API Architecture
  Database
  MongoDB (Mongoose) or
  PostgreSQL (Sequelize)

Authentication & Security
  JWT (Access + Refresh Tokens)
  bcrypt (Password Hashing)

🔐 Authentication & Onboarding
Features
  Secure Signup / Login / Logout
  JWT-based session management
  Mandatory 4-Step Onboarding Flow:
Basic Information
  Name, Age, Occupation, City
  Monthly Income, Phone
  Monthly Expenses
  Rent/EMI, Groceries, Utilities, Transport, Entertainment
Family Details
  Marital Status, Dependents, Children
Risk Profile
  Risk Tolerance & Investment Horizon

All onboarding data is persisted and drives AI insights.

📊 Core Dashboard Metrics
Metric	Description
Net Worth	Total Assets – Total Liabilities
Financial Health Score (0–10)	Weighted score based on debt ratio, savings rate, emergency fund & diversification
Monthly Savings	Income – EMIs – Monthly Expenses
Active Goals	Number of active financial goals

All values are calculated dynamically by the backend.

💼 Financial Management Modules
Assets
Add / Edit / Delete assets (Savings, Investments, Property)

Liabilities
Manage loans, credit cards, EMIs, interest rates

Bills
Track recurring bills
Automatic alerts for upcoming & overdue bills

Goals
Financial goal tracking with:
Target amount
Deadline
Auto-calculated Monthly SIP

Expenses
Log daily expenses with category, date & location

🤖 AI & Financial Intelligence Engine
  🔴 Danger Points (Critical Alerts)
  Low Emergency Fund (< 3× monthly expenses)
  High Weekend Spending Behavior
  Upcoming / Overdue Bills

💡 AI Recommendations
  Spending behavior insights
  Goal acceleration suggestions
  Personalized product recommendations based on:
  Risk profile
  Location
  Income
  Age

📈 Behavior Tracking
  Every expense, transaction, and bill payment is logged and analyzed for:
  Patterns
  Categories
  Locations
  Spending trends

📆 Year-in-Review
  Highest expense category
  Annual savings rate
  Top spending day of the week

🛍️ Product Marketplace
  Browse 11+ Financial Product Categories
  Smart eligibility filtering based on user profile
  Location-specific offers & discounts
  Lead capture for internal sales teams

🔌 API Overview
Core Endpoints
POST   /api/auth/signup
POST   /api/auth/login
POST   /api/users/onboarding
GET    /api/dashboard/summary
GET    /api/dashboard/year-stats
GET    /api/recommendations

GET    /api/user/assets
POST   /api/user/assets
DELETE /api/user/assets/:id

GET    /api/user/liabilities
POST   /api/user/liabilities
DELETE /api/user/liabilities/:id

GET    /api/bills
POST   /api/bills
DELETE /api/bills/:id

GET    /api/goals
POST   /api/goals
DELETE /api/goals/:id

GET    /api/expenses
POST   /api/expenses
DELETE /api/expenses/:id

🗂️ Database Design (Core Collections)
Collection	Purpose
users	Auth, onboarding & profile data
assets	Net worth calculation
liabilities	Debt ratio & score calculation
bills	Alerts & reminders
expenses	Spending analytics
behavior_tracking	AI & pattern detection
✅ Acceptance Criteria

✔ Full onboarding data persistence
✔ Accurate Net Worth & Financial Health Score
✔ AI-generated alerts & recommendations
✔ CRUD operations across all finance modules
✔ UI/UX matches React prototype
✔ API response time under 300ms
✔ No console or runtime errors

📌 Status

🚧 Active Development / Production-Ready Architecture
This repository represents a complete, scalable backend-driven rebuild suitable for real-world deployment.
