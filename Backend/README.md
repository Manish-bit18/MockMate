# MockMate - AI-Powered Mock Interview Platform

MockMate helps students prepare for technical interviews through AI-generated questions, interview simulations, and performance analytics.

## Backend Setup

### Prerequisites

- Java 17
- Maven 3.8+
- MySQL 8+

### Database Setup

```sql
CREATE DATABASE mockmate;
```

### Configuration

Copy `application.properties` and update MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/mockmate
spring.datasource.username=root
spring.datasource.password=yourpassword
```

### Run Application

```bash
mvn clean install
mvn spring-boot:run
```

The server starts at `http://localhost:8080`

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get user profile |
| PUT | /api/auth/profile | Update user profile |
| POST | /api/interviews/generate | Generate interview |
| GET | /api/interviews | Get all interviews |
| GET | /api/interviews/{id} | Get interview by ID |
| POST | /api/interviews/{id}/submit | Submit interview |
| DELETE | /api/interviews/{id} | Delete interview |
| POST | /api/questions/generate | Generate questions |
| GET | /api/questions/{interviewId} | Get questions |
| GET | /api/reports/{interviewId} | Get interview report |
| GET | /api/history | Get practice history |
| DELETE | /api/history/{id} | Delete history entry |
| GET | /api/progress | Get user progress |

### Response Format

```json
{
    "success": true,
    "message": "Operation Successful",
    "data": {}
}
```

### Project Structure

```
src/main/java/com/mockmate/backend/
├── BackendApplication.java
├── controller/   - REST Controllers
├── service/      - Business Logic
├── repository/   - JPA Repositories
├── entity/       - JPA Entities
├── dto/          - Request/Response Objects
├── exception/    - Exception Handling
├── config/       - Application Config
└── client/       - External Service Interfaces
```
