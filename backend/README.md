# Osumare Task API

## Run
```bash
cd backend
npm install
cp .env.example .env
npm start
```
Windows PowerShell: `Copy-Item .env.example .env` instead of `cp`.
API: http://localhost:5000 and docs: http://localhost:5000/docs

## Demo login
`POST /auth/login`
```json
{"email":"admin@osumare.com","password":"Osumare@123"}
```
Copy `token` and add header `Authorization: Bearer YOUR_TOKEN` to POST, PUT and DELETE requests.

## Create task
`POST /tasks` JSON:
```json
{"title":"Call client","description":"Discuss campaign","completed":false}
```
## List and filter
`GET /tasks?page=1&limit=10&sortBy=createdAt&order=desc&completed=false&search=client`

This assignment uses in-memory storage as requested; data is cleared when the server restarts.
