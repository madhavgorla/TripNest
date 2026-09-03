# Milestone 1 Checklist

| Requirement | Implementation | Status |
|---|---|---|
| Database Schema Design | JPA entities for users, roles, profiles, trips, itineraries, activities, destinations, budgets, expenses, notifications and favorites | Done |
| JWT Authentication | Spring Security Resource Server + Nimbus JWT, 1-hour JWT | Done |
| Login / Registration | React calls `/api/auth/login` and `/api/auth/register`; passwords BCrypt encoded | Done |
| OAuth2 Login | Google OAuth2 client + success handler creates/fetches user and redirects with JWT | Done |
| Role-Based Access Control | TRAVELER, GROUP_ADMIN, ADMIN; `/api/admin/**` requires ADMIN | Done |
| Profile Creation | Profile row is created automatically when a profile is first requested | Done |
| Travel Preferences | Stored in `profiles.travel_preferences` | Done |
| Favorite Destinations | `favorite_destinations` table + REST endpoints | Done |
| Account Settings | Profile/account settings fields + React settings page | Done |
| Authentication Flow Integration | React stores JWT and sends `Authorization: Bearer <JWT>` to backend | Done |

## Demonstration flow

1. Start PostgreSQL and create `tripnest_db`.
2. Set the backend PostgreSQL password.
3. Start Spring Boot on port 8080.
4. Confirm Hibernate creates the tables.
5. Start React on port 5173.
6. Register a new user.
7. Confirm the user and BCrypt password exist in PostgreSQL.
8. Confirm the user receives `TRAVELER` in `user_roles`.
9. Login and confirm `tripnest_token` exists in browser local storage.
10. Open Profile and Account Settings to demonstrate authenticated API calls.
11. Add/remove favorite destinations.
12. Configure Google OAuth credentials and demonstrate Google login.
13. Assign ADMIN to a test account using the SQL in README and demonstrate `/api/admin/users`.
