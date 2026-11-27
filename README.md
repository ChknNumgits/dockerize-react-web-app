# dockerize-react-web-app

**Weekly Assignment 06 – Dockerize a React Web App**

## 1. Project Overview

This project demonstrates how to dockerize a React web application and connect it to a REST API server and PostgreSQL database using Docker Compose.

### Technologies Used
- React.js
- Node.js
- Restify
- PostgreSQL
- Knex.js
- Docker & Docker Compose
- SWR

## 2. Project Structure

```text
dockerize-react-web-app/
├── api-server/
│   ├── migrations/
│   ├── seeds/
│   ├── Dockerfile
│   ├── index.js
│   ├── knexfile.js
│   └── package.json
├── frontend-react/
│   ├── public/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── .env.sample
├── docker-compose.yml
└── README.md
```

## 3. Configuration

Create a `.env` file in the project root by copying `.env.sample`:

```bash
cp .env.sample .env
```

Update the environment variables if necessary.

## 4. Run the Application

Build and start all services:

```bash
docker compose up --build -d
```

Check the running containers:

```bash
docker compose ps
```

## 5. Database Setup

Run database migrations:

```bash
docker exec -it api_1 bash
knex migrate:latest
```

Run seed files:

```bash
knex seed:run
exit
```

## 6. Access the Application

- **Frontend:** http://localhost:3000
- **API Server:** http://localhost:8080
- **Room API:** http://localhost:8080/room

In GitHub Codespaces, open the forwarded port 3000 to access the frontend.

## 7. Stop the Application

Stop and remove the containers and network:

```bash
docker compose down
```