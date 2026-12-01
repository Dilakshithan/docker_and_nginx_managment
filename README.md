# Task Manager Application

A containerized Task Manager application built using **React, Node.js, Express, PostgreSQL, Docker, and Nginx**.

The project demonstrates how to deploy a multi-container application using Docker Compose and configure Nginx as a reverse proxy and load balancer across multiple backend instances.

## Architecture

```text
                    Client / Browser
                           |
                           |
                   Nginx (Port 80)
                      /          \
                     /            \
             Frontend Proxy     API Proxy
                  |                 |
                  v                 v
           React + Vite       Nginx Upstream
             (Port 5173)       Load Balancer
                                     |
                         +-----------+-----------+
                         |           |           |
                         v           v           v
                     Backend 1  Backend 2  Backend 3
                     (3001:3000) (3002:3000) (3003:3000)
                         |           |           |
                         +-----------+-----------+
                                     |
                                     v
                              PostgreSQL
                                (5432)
```

## Technologies Used

### Frontend
- React
- Vite

### Backend
- Node.js
- Express.js
- PostgreSQL

### Infrastructure & Deployment
- Docker
- Docker Compose
- Nginx
- Linux (Ubuntu)

## Key Features

- Create new tasks.
- View all tasks.
- Update existing tasks.
- Delete tasks.
- PostgreSQL database for persistent storage.
- Three independent backend instances.
- Nginx reverse proxy for frontend and API requests.
- Round-robin load balancing across backend instances.
- Docker Compose for multi-container orchestration.
- Docker bridge network for inter-container communication.
- Named Docker volume for PostgreSQL data persistence.

## Project Structure

```text
docker_task_managment/
│
├── backend/
│   ├── Dockerfile
│   ├── server.js
│   ├── db.js
│   ├── init.sql
│   └── .env
│
├── frontend/
│   ├── Dockerfile
│   ├── src/
│   ├── package.json
│   └── ...
│
├── docker-compose.yml
└── README.md
```

## Application Setup

### Prerequisites

Make sure the following tools are installed:

- Docker
- Docker Compose
- Nginx
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

Navigate into the project directory:

```bash
cd docker_task_managment
```

### 2. Configure Environment Variables

Create the environment file:

```bash
nano backend/.env
```

Add the following variables:

```env
POSTGRES_USER=taskuser
POSTGRES_PASSWORD=your_password
POSTGRES_DB=taskmanager
```

Replace `your_password` with your own password.

### 3. Build and Start Containers

Run:

```bash
sudo docker compose --env-file ./backend/.env up -d --build
```

This command builds the application images and starts the containers in detached mode.

### 4. Check Running Containers

```bash
sudo docker compose --env-file ./backend/.env ps
```

### 5. Configure Nginx

Configure Nginx to forward:

- `/` → React frontend (`127.0.0.1:5173`)
- `/api/` → Backend instances (`127.0.0.1:3001`, `3002`, `3003`)

The backend instances are configured as an Nginx upstream group.

Example:

```nginx
upstream task_backend {
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
    server 127.0.0.1:3003;
}

server {
    listen 80;
    server_name localhost;

    location /api/ {
        proxy_pass http://task_backend;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        proxy_pass http://127.0.0.1:5173;

        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

Test the Nginx configuration:

```bash
sudo nginx -t
```

Reload Nginx:

```bash
sudo systemctl reload nginx
```

### 6. Access the Application

Open your browser:

```text
http://localhost
```

## Backend API Endpoints

| Method | Endpoint         | Description                             |
|--------|------------------|-----------------------------------------|
| GET    | `/api/tasks`     | Retrieve all tasks                      |
| POST   | `/api/tasks`     | Create a new task                       |
| PUT    | `/api/tasks/:id` | Update a task                           |
| DELETE | `/api/tasks/:id` | Delete a task                           |
| GET    | `/api/health`    | Check backend and database connectivity |

## Docker Commands

Check running containers:

```bash
sudo docker compose --env-file ./backend/.env ps
```

View container logs:

```bash
sudo docker compose --env-file ./backend/.env logs
```

View a specific backend's logs:

```bash
sudo docker compose --env-file ./backend/.env logs backend1
```

Stop the application:

```bash
sudo docker compose --env-file ./backend/.env down
```

Start the application again:

```bash
sudo docker compose --env-file ./backend/.env up -d
```

## Concepts Practiced

Through this project, I gained practical experience with:

- Containerization using Docker.
- Writing Dockerfiles.
- Multi-container application deployment.
- Docker Compose services and networking.
- Docker bridge networks.
- Persistent storage using Docker volumes.
- Environment variable configuration.
- Nginx reverse proxy configuration.
- Nginx upstream configuration.
- Round-robin load balancing.
- HTTP request forwarding and proxy headers.
- WebSocket proxy configuration.
- Connecting Node.js applications with PostgreSQL.


Author:Dilakshithan

Project:Docker-Based Task Manager Application