### To run in Development (Hot reloading & Debugging port):
```docker
COMPOSE_PROFILES=dev docker compose up --build -d
```

### Once it is running in detached mode, if you ever want to peek at the logs again to see what Spring Boot or MySQL is doing, you can simply run:
```docker
COMPOSE_PROFILES=dev docker compose logs -f
```

### To run in Production:
```docker
COMPOSE_PROFILES=prod docker compose up --build -d
```