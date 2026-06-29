# Northstar Service Operations

A fictional workplace simulation for practising application troubleshooting, REST APIs, JSON, Postman, JavaScript code reading, logs, Git, and incident documentation.

## Business context

Northstar Equipment is a fictional European equipment distributor. Customer-service agents create urgent support cases in an internal web application. Each case is also sent to a downstream Operations system.

A production incident has been reported. Your assignment is in `docs/TICKET-001.md`.

## Requirements

- Node.js 20 or newer
- npm
- Visual Studio Code
- Postman

## Start the application

Open this folder in Visual Studio Code and run:

```powershell
npm install
npm start
```

Then open `http://localhost:3000`.

Keep the terminal visible while reproducing the incident because application logs may contain useful evidence.

## Useful endpoints

- `GET /api/health`
- `GET /api/cases`
- `POST /api/cases`

Do not search for a reference solution yet. Investigate the reported behaviour first.

## Git setup

After the application runs successfully:

```powershell
git init
git add .
git commit -m "Initial Northstar incident lab"
```

You can create a private or public GitHub repository later, after completing the ticket.
