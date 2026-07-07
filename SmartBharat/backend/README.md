# Smart Bharat Backend

Spring Boot 3 REST API backend for the Smart Bharat Civic Portal — connects seamlessly to the existing React + Vite frontend.

---

## Tech Stack

| Layer         | Technology                          |
|---------------|-------------------------------------|
| Language      | Java 17                             |
| Framework     | Spring Boot 3.4.3                   |
| Build         | Maven                               |
| Database      | MySQL 8+                            |
| ORM           | Spring Data JPA / Hibernate         |
| Security      | Spring Security + JWT (jjwt 0.12.x) |
| AI            | Google Gemini API (via WebClient)   |
| Docs          | Swagger / SpringDoc OpenAPI 2.8.x   |
| Utilities     | Lombok, SLF4J                       |

---

## Prerequisites

- **Java 17** installed (`java -version`)
- **Maven 3.8+** installed (`mvn -version`)
- **MySQL 8+** running on `localhost:3306`
- **Google Gemini API Key** — get one free at https://aistudio.google.com/apikey

---

## Setup Steps

### 1. Create the MySQL Database

```sql
mysql -u root -p < schema.sql
```

Or manually run in MySQL Workbench:

```sql
CREATE DATABASE IF NOT EXISTS smartbharat;
```

### 2. Configure application.properties

Open `src/main/resources/application.properties` and update:

```properties
# MySQL credentials
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

# Google Gemini API Key
app.gemini.api-key=YOUR_GEMINI_API_KEY
```

### 3. Build and Run

```bash
cd "d:\New folder\SmartBharat\backend"
mvn clean spring-boot:run
```

The server starts at **http://localhost:8080**

---

## API Endpoints

### Authentication (Public)

| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| POST   | `/api/auth/register`  | Register new user  |
| POST   | `/api/auth/login`     | Login, get JWT     |

**Register:**
```json
POST /api/auth/register
{
  "name": "Ajay Kumar",
  "email": "ajay@example.com",
  "password": "password123"
}
```

**Login:**
```json
POST /api/auth/login
{
  "email": "citizen@smartbharat.gov.in",
  "password": "password123"
}
```

Returns:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "name": "Ajay Kumar",
    "email": "citizen@smartbharat.gov.in"
  }
}
```

> Use the token as `Authorization: Bearer <token>` for all protected endpoints.

---

### Complaints (Protected — JWT required)

| Method | Endpoint                | Description              |
|--------|-------------------------|--------------------------|
| POST   | `/api/complaints`       | Create a complaint       |
| GET    | `/api/complaints`       | Get all complaints       |
| GET    | `/api/complaints/{id}`  | Get complaint by ID      |
| PUT    | `/api/complaints/{id}`  | Update complaint         |
| DELETE | `/api/complaints/{id}`  | Delete complaint         |

**Create Complaint:**
```json
POST /api/complaints
{
  "category": "Garbage & Sanitation",
  "title": "Waste buildup near market",
  "description": "Large pile of garbage uncollected for 5 days.",
  "location": "Dwarka Sector 4 Market, New Delhi"
}
```

---

### AI Chat (Protected — JWT required)

| Method | Endpoint    | Description                     |
|--------|-------------|---------------------------------|
| POST   | `/api/chat` | Ask the AI civic assistant      |

```json
POST /api/chat
{
  "question": "How do I apply for Income Certificate?"
}
```

Returns:
```json
{
  "success": true,
  "message": "AI response generated",
  "data": {
    "answer": "To apply for an Income Certificate..."
  }
}
```

---

### Government Schemes (Protected — JWT required)

| Method | Endpoint       | Description                         |
|--------|----------------|-------------------------------------|
| POST   | `/api/schemes` | Get personalized scheme recommendations |

```json
POST /api/schemes
{
  "age": 22,
  "occupation": "Student",
  "income": 200000,
  "state": "Tamil Nadu"
}
```

Returns:
```json
{
  "success": true,
  "message": "Schemes retrieved successfully",
  "data": [
    {
      "schemeName": "Post-Matric Scholarship Scheme",
      "eligibility": "Students with family income below ₹2.5 Lakh",
      "benefits": "Full tuition waiver + monthly stipend",
      "howToApply": "Apply at scholarships.gov.in with Aadhaar and income certificate"
    }
  ]
}
```

---

## Swagger UI

Once the server is running, open:

```
http://localhost:8080/swagger-ui.html
```

1. Click **Authorize** button (🔒)
2. Paste your JWT token (from login response)
3. Test all endpoints interactively

---

## Postman Collection

Import `SmartBharat.postman_collection.json` into Postman.

The Login request automatically saves the JWT token as `{{token}}` — all other requests use it automatically.

---

## Project Structure

```
backend/
├── pom.xml
├── schema.sql
├── SmartBharat.postman_collection.json
├── README.md
└── src/main/java/com/smartbharat/
    ├── SmartBharatApplication.java
    ├── controller/
    │   ├── AuthController.java
    │   ├── ChatController.java
    │   ├── ComplaintController.java
    │   └── SchemeController.java
    ├── service/
    │   ├── AuthService.java
    │   ├── ChatService.java
    │   ├── ComplaintService.java
    │   └── SchemeService.java
    ├── repository/
    │   ├── UserRepository.java
    │   └── ComplaintRepository.java
    ├── entity/
    │   ├── User.java
    │   └── Complaint.java
    ├── dto/
    │   ├── ApiResponse.java
    │   ├── RegisterRequest.java
    │   ├── LoginRequest.java
    │   ├── LoginResponse.java
    │   ├── ComplaintRequest.java
    │   ├── ComplaintResponse.java
    │   ├── ChatRequest.java
    │   ├── ChatResponse.java
    │   ├── SchemeRequest.java
    │   └── SchemeResponse.java
    ├── security/
    │   ├── JwtFilter.java
    │   └── SecurityConfig.java
    ├── config/
    │   ├── CorsConfig.java
    │   └── SwaggerConfig.java
    ├── exception/
    │   ├── ResourceNotFoundException.java
    │   └── GlobalExceptionHandler.java
    └── util/
        └── JwtUtil.java
```

---

## CORS

Configured to allow requests from `http://localhost:5173` (React Vite frontend).

---

## Demo Credentials (after running schema.sql)

| Field    | Value                            |
|----------|----------------------------------|
| Email    | citizen@smartbharat.gov.in       |
| Password | password123                      |

---

## Common Issues

| Problem | Solution |
|---------|----------|
| `Communications link failure` | MySQL not running or wrong port |
| `Access denied for user 'root'` | Update MySQL password in application.properties |
| `AI returns fallback schemes` | Gemini API key missing or invalid |
| `401 Unauthorized` on complaints | Add `Authorization: Bearer <token>` header |
| `Port 8080 already in use` | Change `server.port` in application.properties |
