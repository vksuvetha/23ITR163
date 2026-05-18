# Vehicle Maintenance Scheduler Microservice

This backend service fetches depot and vehicle maintenance task data from the given protected APIs and returns an optimized maintenance schedule.

## Problem Solved

Each depot has limited `MechanicHours`. Each vehicle maintenance task has:

- `Duration` = mechanic hours needed
- `Impact` = operational importance score

The goal is to choose tasks such that:

- total duration does not exceed available mechanic hours
- total impact is maximum

This is solved using the **0/1 Knapsack Dynamic Programming approach**.

## Tech Stack

- Node.js
- Express.js
- Axios
- Dotenv
- Provided Log API middleware

## Folder Structure

```txt
vehicle_scheduling/
├── src/
│   ├── app.js
│   ├── controllers/
│   │   └── schedule.controller.js
│   ├── middleware/
│   │   └── requestLogger.js
│   ├── routes/
│   │   └── schedule.routes.js
│   └── services/
│       ├── logger.service.js
│       └── scheduler.service.js
├── index.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup

```bash
npm install
```

Create a `.env` file by copying `.env.example`:

```env
PORT=5000
BASE_URL=http://4.224.186.213/evaluation-service
ACCESS_TOKEN=paste_your_bearer_token_here
```

Do not push `.env` to GitHub.

## Run

```bash
npm run dev
```

or

```bash
npm start
```

## Test APIs in Postman

### 1. Root Check

```txt
GET http://localhost:5000/
```

Expected response:

```txt
Vehicle Maintenance Scheduler Microservice is running
```

### 2. Optimized Schedule

```txt
GET http://localhost:5000/api/schedule
```

Expected response format:

```json
{
  "success": true,
  "message": "Optimized vehicle maintenance schedule generated successfully",
  "data": [
    {
      "depotId": 1,
      "mechanicHours": 60,
      "selectedTasks": [
        {
          "taskId": "example-task-id",
          "duration": 10,
          "impact": 5
        }
      ],
      "totalDuration": 60,
      "totalImpact": 100
    }
  ]
}
```

## How It Works

1. Client calls `GET /api/schedule`.
2. Controller calls protected Depot API and Vehicle API using Bearer token.
3. Vehicle tasks are passed to the scheduler service.
4. Scheduler applies dynamic programming.
5. API returns the best selected tasks for each depot.
6. Logging middleware calls the provided Log API.

## Algorithm Explanation

The scheduling logic is treated as a 0/1 Knapsack problem:

- `MechanicHours` = capacity
- `Duration` = weight
- `Impact` = value

For each task, the algorithm decides whether to include it or skip it. It uses dynamic programming to avoid checking all combinations manually.

## Git Commands

```bash
git init
git add .
git commit -m "Create vehicle scheduling microservice"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## Submission Checklist

- Code pushed inside `vehicle_scheduling` folder
- `.env` not pushed
- Postman output screenshot added if required
- Terminal running screenshot added if required
- README included
