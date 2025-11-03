## Create a virtual environment
```bash
python3 -m venv venv
```

## Connect to the virtual environment
```bash
source venv/bin/activate
```

## Add you database (neo4j) information:
It must have the same filename as the neo4j_db_connection.example.txt, without the .example,
It must have the same variable name.

## Add environnement variable:
It must have the same filename as the .env.example, without the .example,
It must have the same variable name.

## Build container
```bash
docker compose build
```

## Run container dev
```bash
docker compose up
```

## Run container production
```bash
docker compose up -d
```