# ISMT College sample website

Lightweight Next.js demo website for a fictional cloud migration coursework scenario
(ISMT College migrating to Azure with Cloud Pulse Pvt Ltd). It has static pages,
Azure hosting information, and a health endpoint for the load balancer.

## Run locally
```
npm install
npm run build
npm start
```
Open http://localhost:3000

## Endpoints
- `/` Home, `/about`, `/programmes`, `/admissions`, `/contact`
- `/cloud` hosting page; shows the name of the server that answered
- `/api/health` JSON health check (HTTP 200) for the Application Gateway
