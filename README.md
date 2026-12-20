# PulseDesk — Smart Support & Lead Triage Hub

PulseDesk is a full-stack customer inquiry management system that uses AI to classify incoming messages, identify urgency, generate summaries, and suggest replies.

The application includes an Angular dashboard, a Spring Boot REST API, MySQL persistence, and Google Gemini AI integration. A React/Vite frontend is also included in the repository.

## Features

- Customer inquiry submission with name, contact, and message.
- AI-powered inquiry classification and urgency detection.
- AI-generated inquiry summaries and suggested replies.
- Categories: Sales, Support, Appointment, Billing, Spam, Needs Manual Review.
- Urgency levels: Low, Medium, High.
- MySQL database persistence using Spring Data JPA.
- Inquiry dashboard with search and status filtering.
- Inquiry status management: New, Reviewed, Resolved.
- Fallback handling for missing API keys and AI provider errors.
- Manual review fallback for unsuccessful AI responses.
- Responsive dashboard interface.

## Technology Stack

**Backend**
- Java 21
- Spring Boot 3.4.5
- Spring Web
- Spring Data JPA
- Bean Validation
- Maven

**Frontend**
- Angular
- TypeScript
- HTML and CSS
- React and Vite (additional frontend)

**Database and AI**
- MySQL 8
- Google Gemini API

## Project Structure

```text
smart-support-lead-triage-hub/
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── .env.example
│
├── frontend-angular/
│   ├── src/
│   └── package.json
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the application:

- Java JDK 21
- Maven 3.9 or later
- Node.js and npm
- MySQL 8

## Local Setup

### 1. Create the database

Open MySQL and execute:

```sql
CREATE DATABASE smart_support_hub;
```

### 2. Configure the backend

Open PowerShell and navigate to the backend directory:

```powershell
cd backend
```

Configure the environment variables:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/smart_support_hub?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:GEMINI_API_KEY="your_gemini_api_key"
$env:GEMINI_MODEL="gemini-3.5-flash-lite"
$env:FRONTEND_URL="http://localhost:4200"
```

Replace the database password and Gemini API key with your own values.

Start the backend:

```powershell
mvn spring-boot:run
```

Backend URL:

`http://localhost:8080`

### 3. Run the Angular frontend

Open another PowerShell terminal from the project root:

```powershell
cd frontend-angular
npm install
npm start
```

Open the application:

`http://localhost:4200`

### 4. React/Vite frontend

An additional React/Vite frontend is included in the `frontend` directory.

To run it:

```powershell
cd frontend
npm install
npm run dev
```

The Vite development server normally runs at:

`http://localhost:5173`

Configure its API URL according to the frontend environment configuration before using it with the backend.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/inquiries` | Create an inquiry and perform AI triage |
| GET | `/api/inquiries` | Retrieve all inquiries |
| GET | `/api/inquiries?status=NEW` | Filter inquiries by status |
| PATCH | `/api/inquiries/{id}/status` | Update inquiry status |
| POST | `/api/inquiries/retry-failed` | Retry inquiries previously processed using fallback |

### Create Inquiry Example

```json
{
  "name": "Alex Morgan",
  "contact": "alex@example.com",
  "message": "I need help with my invoice."
}
```

### Update Status Example

```json
{
  "status": "REVIEWED"
}
```

## AI Processing and Fallback

Google Gemini analyzes customer messages and generates structured results containing:

- Category
- Urgency
- Summary
- Suggested reply

If the API key is missing or AI processing fails, the backend uses a fallback response rather than allowing the inquiry submission to fail.

The fallback classification uses:

- Category: `Needs Manual Review`
- Urgency: `Medium`

The inquiry is still saved in the database, and the fallback status is available for visibility in the application.

## Deployment

The application can be deployed using separate hosting services for the backend, frontend, and database.

**Backend**
- Deploy the Spring Boot application using a Java-compatible hosting service or Docker.
- Configure `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `GEMINI_API_KEY`, `GEMINI_MODEL`, and `FRONTEND_URL` as hosting environment variables.

**Frontend**
- Build and deploy the Angular or React frontend using a static frontend hosting service.
- Configure the frontend API URL to point to the deployed backend.

**Database**
- Use a managed MySQL database.
- Configure the production database connection through environment variables.

Update the backend's `FRONTEND_URL` to the deployed frontend's exact origin.

## Security

- Never commit real API keys or database passwords.
- Keep credentials in environment variables.
- Use `.env.example` only for placeholder configuration.
- Keep actual `.env` files out of Git.

## Author

PulseDesk — Smart Support & Lead Triage Hub