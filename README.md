# TripNest — Milestone 1 Connected Project

This package connects the supplied React frontend repository to the supplied Spring Boot backend repository and implements the Milestone 1 scope.

## Stack
- React + Vite — `http://localhost:5173`
- Spring Boot — `http://localhost:8080`
- PostgreSQL — `localhost:5432`
- Spring Security + JWT
- Google OAuth2 Login
- JPA/Hibernate
- BCrypt password hashing

## Milestone 1 implemented
1. Database schema design for users, roles, profiles, trips, itineraries, activities, destinations, budgets, expenses, notifications and favorite destinations.
2. JWT login and registration.
3. BCrypt password hashing.
4. Google OAuth2 login with redirect to `/oauth-success?token=<JWT>`.
5. Role-based access control with `TRAVELER`, `GROUP_ADMIN` and `ADMIN` roles. `/api/admin/**` requires `ADMIN`.
6. Profile creation/read/update.
7. Travel preferences and account settings.
8. Favorite destinations.
9. React authentication flow connected to Spring Boot REST APIs.
10. Protected React routes using the JWT.

## PostgreSQL setup
Create the database in pgAdmin:

```sql
CREATE DATABASE tripnest_db;
```

In `backend/src/main/resources/application.properties`, set your PostgreSQL password:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/tripnest_db
spring.datasource.username=postgres
spring.datasource.password=YOUR_POSTGRES_PASSWORD
```

Hibernate uses `ddl-auto=update`, so it creates/updates the tables from the entities. Do not manually create the tables.

## Run backend
From `backend`:

```powershell
.\mvnw.cmd spring-boot:run
```

If Maven is installed:

```powershell
mvn spring-boot:run
```

## Run frontend
From `frontend`:

```powershell
npm install
npm run dev
```

The frontend uses:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

## Google OAuth2 setup
Create a Google OAuth Web application and configure the backend environment variables:

```text
GOOGLE_CLIENT_ID=<your-client-id>
GOOGLE_CLIENT_SECRET=<your-client-secret>
```

Authorized redirect URI:

```text
http://localhost:8080/login/oauth2/code/google
```

The backend redirects successful Google authentication to:

```text
http://localhost:5173/oauth-success?token=<JWT>
```

## Admin role for demonstration
New registrations receive `TRAVELER`. To make an existing account an admin in PostgreSQL, after registering the account run:

```sql
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u
CROSS JOIN roles r
WHERE u.email = 'YOUR_EMAIL'
  AND r.name = 'ADMIN'
ON CONFLICT DO NOTHING;
```

Then log in again to receive a JWT containing the updated role.

## Main API endpoints

### Public
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /oauth2/authorization/google`

### Authenticated
- `GET /api/profile`
- `PUT /api/profile`
- `GET /api/profile/favorites`
- `POST /api/profile/favorites/{destinationId}`
- `DELETE /api/profile/favorites/{destinationId}`
- `GET /api/destinations`
- `GET /api/trips`
- `GET /api/trips/{id}`
- `POST /api/trips`
- `GET /api/test/protected`

### Admin
- `GET /api/admin/users`

## Important
Do not commit your PostgreSQL password or Google OAuth client secret to GitHub. Use environment variables for real credentials.
