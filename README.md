# Microservices with Docker Compose

## What this project does

I used Docker to package the Node.js services separately and Docker Compose to run them together. Each service has its 
own container, and all four containers share a bridge network so they can communicate by service name instead of using localhost.

The repository I started from contains four services (User, Product, Order and Gateway), so I kept all four in this setup. 
The Gateway forwards API requests to the relevant service.

## Project structure

```text
submission/
├── user-service/
│   ├── Dockerfile
│   ├── app.js
│   └── package.json
├── product-service/
│   ├── Dockerfile
│   ├── app.js
│   └── package.json
├── order-service/
│   ├── Dockerfile
│   ├── app.js
│   └── package.json
├── gateway-service/
│   ├── Dockerfile
│   ├── app.js
│   └── package.json
├── screenshots/
├── docker-compose.yml
└── README.md
```

## Requirements

- Docker Desktop (Windows/macOS) or Docker Engine (Linux)
- Docker Compose v2 (`docker compose` command)
- Ports 3000, 3001, 3002 and 3003 should be free

## Run the project

Open a terminal in the `submission` directory and run:

```bash
docker compose up --build
```

The first run may take a little longer because Docker needs to download the Node.js base image and install 
the npm packages. Keep this terminal open while testing.

To check container status in another terminal:

```bash
docker compose ps
```

To stop the application, press `Ctrl + C` in the first terminal and run:

```bash
docker compose down
```

## Test the services

These endpoints can be opened in a browser or tested with `curl`:

| Service | Health check | Main endpoint |
|---|---|---|
| User | `http://localhost:3000/health` | `http://localhost:3000/users` |
| Product | `http://localhost:3001/health` | `http://localhost:3001/products` |
| Order | `http://localhost:3002/health` | `http://localhost:3002/orders` |
| Gateway | `http://localhost:3003/health` | `/api/users`, `/api/products`, `/api/orders` |

Example commands:

```bash
curl http://localhost:3000/users
curl http://localhost:3001/products
curl http://localhost:3002/orders
curl http://localhost:3003/api/users
curl http://localhost:3003/api/products
curl http://localhost:3003/api/orders
```

Create a sample order through the Gateway:

```bash
curl -X POST http://localhost:3003/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId":1,"productId":1}'
```

Then run `curl http://localhost:3003/api/orders` to see the order in the current running container. The sample order list is held in memory, so it resets when the Order Service container is recreated.

## How the Docker setup works

- Each service has its own Dockerfile and installs only its production dependencies.
- `docker-compose.yml` builds and starts all four services.
- The `microservices-network` bridge network allows containers to reach each other using names such as `user-service` and `order-service`.
- The host port mappings make the services available from the local machine.
- Health checks verify that each service responds before the Gateway is started.

## Screenshots for submission

Screenshots must come from an actual run on your computer. I have not inserted made-up Docker screenshots. After running the commands above, save these images in the `screenshots/` folder and keep the filenames below (or update the names here):

1. `01-docker-compose-ps.png` — terminal showing all four containers running/healthy after `docker compose ps`.
2. `02-user-service.png` — browser or terminal showing the response from `http://localhost:3000/users`.
3. `03-product-service.png` — response from `http://localhost:3001/products`.
4. `04-order-service.png` — response from `http://localhost:3002/orders`.
5. `05-gateway-service.png` — response from `http://localhost:3003/api/users` (you can also capture products/orders).

On Windows, use Snipping Tool; on macOS, use Shift + Command + 4; on Linux, use the desktop screenshot shortcut. Make sure the URL/command and response are readable. Do not use sample or edited screenshots as proof of a successful run.

## Troubleshooting

**A port is already in use**

Stop the program currently using that port, or change the host-side value before the colon in `docker-compose.yml` (for example, `3100:3000`).

**A container exits or keeps restarting**

Check its logs:

```bash
docker compose logs user-service
docker compose logs product-service
docker compose logs order-service
docker compose logs gateway-service
```

**The Gateway cannot reach another service**

Check that all services are on `microservices-network` and that the Gateway environment URLs use the Compose service names. Inside a container, `localhost` refers to that same container, not another service.

**Changes are not appearing after editing files**

Rebuild the images and recreate the containers:

```bash
docker compose down
docker compose up --build
```

**Check the Docker installation**

```bash
docker --version
docker compose version
```

## What I checked before submission

- Dockerfiles are included for User, Product, Order and Gateway services.
- The Compose file defines port mappings, one shared network, service URLs and health checks.
- The service endpoints and test commands are listed above.

**Local validation note:** this package was prepared from the repository structure and endpoint definitions, but Docker could not be run in the environment where the files were assembled. Please run the commands on your machine and add the real screenshots before submitting. Only mark the testing section as complete after you have confirmed the containers and endpoints locally.

## Source repository

https://github.com/mohanDevOps-arch/Microservices-Task
