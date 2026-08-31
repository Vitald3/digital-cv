# Digital CV - GraphQL API

This is a backend application showcasing a digital business card using NestJS, Prisma, and GraphQL. 
It automatically provisions a PostgreSQL database and seeds it with demo data upon startup.

## Technologies Used
- TypeScript
- Node.js
- NestJS
- Prisma
- GraphQL
- Docker & Docker Compose
- PostgreSQL

## Requirements
- Docker and Docker Compose
- Node.js (if running locally without Docker)

## How to Run (Docker)

This is the recommended way, as it provisions the database automatically.

1. Clone or extract this repository.
2. In the root directory, run:
   ```bash
   docker-compose up --build -d
   ```
3. The application will start at `http://localhost:3000`.
4. Open the Apollo Sandbox at `http://localhost:3000/graphql`.

### Example Query
You can test the GraphQL API with the following query in the Apollo Sandbox:

```graphql
query {
  profile {
    name
    description
    skills {
      name
    }
    experience {
      company
      position
    }
    projects {
      name
    }
  }
}
```

## How to Run (Locally)

1. Ensure you have a running PostgreSQL instance.
2. Configure your `DATABASE_URL` in the `.env` file.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Push the Prisma schema to the database (creates tables):
   ```bash
   npx prisma db push
   ```
5. Seed the database with initial data:
   ```bash
   npx prisma db seed
   ```
6. Start the application:
   ```bash
   npm run start:dev
   ```

## Architecture
- **GraphQL Module**: configured with Apollo Driver and uses Apollo Server's landing page for the Sandbox.
- **Prisma Module**: automatically creates the required relations between Profile, Skills, Projects, and Experience.
- **Separation of Concerns**: business logic resides in `ProfileService`, API definition is handled by `ProfileResolver`, and Database schema is strictly defined in `schema.prisma`.
