# 🏋️ Fitnova AI


AI Powered Fitness Tracking Platform built using Spring Boot Microservices, React, RabbitMQ and Google Gemini AI.
</p>

---

# 📖 Overview

Fitnova AI is an intelligent fitness platform that enables users to monitor workouts, track activities, and receive AI-powered fitness recommendations.

The project follows a **Microservices Architecture** where each service has an independent responsibility while communicating through REST APIs and RabbitMQ.

The system provides secure authentication, activity tracking, AI-generated recommendations, and scalable service communication using Spring Cloud components.

---

# ✨ Features

### 🔐 Authentication

- User Registration
- User Login
- JWT Authentication
- Password Encryption
- Secure REST APIs

---

### 🏃 Activity Tracking

- Workout Logging
- Daily Activity Tracking
- Calories Monitoring
- Activity History
- Personalized Dashboard

---

### 🤖 AI Recommendation Engine

- AI Generated Workout Plans
- Personalized Recommendations
- Google Gemini AI Integration
- Smart Fitness Suggestions

---

### ☁️ Microservices

- API Gateway
- Eureka Service Discovery
- Config Server
- RabbitMQ Messaging
- Independent Databases
- Scalable Architecture

---

# 🏗 Architecture

```
                        React Frontend
                              │
                              ▼
                      Spring Cloud Gateway
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
 User Service         Activity Service         AI Service
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              │
                         RabbitMQ Broker
                              │
                         MySQL Databases

                 Eureka Discovery Server
                 Spring Cloud Config Server
```

---

# 📂 Project Structure

```
Fitnova-AI
│
├── fitness-app-frontend
│
├── gateway
│
├── userservice
│
├── activityservice
│
├── aiservices
│
├── configserver
│
└── eureka
```

---

# 🛠 Tech Stack

## Backend

- Java 21
- Spring Boot
- Spring Security
- Spring Cloud Gateway
- Spring Cloud Config
- Spring Data JPA
- Hibernate
- REST API
- RabbitMQ
- Eureka Discovery Server
- Maven

---

## Frontend

- React
- Vite
- Material UI
- Redux Toolkit
- React Router
- Axios

---

## Database

- MySQL

---

## AI

- Google Gemini API

---

## DevOps & Tools

- Git
- GitHub
- Docker
- IntelliJ IDEA
- VS Code
- Postman

---

# 🔄 Request Flow

```
User
 │
 ▼
React Frontend
 │
 ▼
API Gateway
 │
 ▼
Service Discovery (Eureka)
 │
 ├───────────────┐
 ▼               ▼
User Service   Activity Service
        │
        ▼
    RabbitMQ
        │
        ▼
    AI Service
        │
        ▼
     MySQL
```

---

# ⚙ Microservices

| Service | Description |
|----------|-------------|
| Gateway | Routes all incoming requests |
| User Service | Authentication & User Management |
| Activity Service | Activity Tracking |
| AI Service | AI Recommendation Engine |
| Eureka | Service Discovery |
| Config Server | Centralized Configuration |

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/harsh09jt/Fitnova-AI.git

cd Fitnova-AI
```

---

## Frontend

```bash
cd fitness-app-frontend

npm install

npm run dev
```

---

## Backend

Run services in this order:

```
1. Config Server

2. Eureka Server

3. User Service

4. Activity Service

5. AI Service

6. API Gateway
```

---

# 🔑 Environment Variables

Create environment variables before running.

```
GEMINI_API_KEY=YOUR_API_KEY

MYSQL_USERNAME=YOUR_USERNAME

MYSQL_PASSWORD=YOUR_PASSWORD

JWT_SECRET=YOUR_SECRET
```

---

# 📸 Screenshots

> Add screenshots inside `/screenshots`

```
screenshots/
│
├── Login.png
├── Dashboard.png
├── Activity.png
├── AIRecommendation.png
└── Profile.png
```

Then update README:

```
## Login

![Login](screenshots/Login.png)

## Dashboard

![Dashboard](screenshots/Dashboard.png)

## AI Recommendation

![AI](screenshots/AIRecommendation.png)
```

---

# 🌍 Deployment

### Frontend

Vercel

```
https://YOUR_FRONTEND_URL.vercel.app
```

---

### Backend

Render

```
https://YOUR_API_URL.onrender.com
```

---

# 📊 Technologies Used

| Category | Technologies |
|-----------|--------------|
| Language | Java, JavaScript |
| Backend | Spring Boot, Spring Security, Spring Cloud |
| Frontend | React, Vite |
| Database | MySQL |
| Messaging | RabbitMQ |
| AI | Google Gemini |
| Build Tool | Maven |
| Version Control | Git, GitHub |
| Deployment | Vercel, Render |

---

# 📈 Future Enhancements

- AI Diet Planner
- Nutrition Recommendation
- Smartwatch Integration
- Workout Analytics
- Mobile Application
- Push Notifications
- Social Fitness Community
- Real-time Progress Charts
- Dark Mode
- Multi-language Support

---

# 🤝 Contributing

Contributions are always welcome!

1. Fork the repository

2. Create your feature branch

```
git checkout -b feature/NewFeature
```

3. Commit your changes

```
git commit -m "Added New Feature"
```

4. Push to your branch

```
git push origin feature/NewFeature
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

See the LICENSE file for details.

---

# 👨‍💻 Author

## Harsh Kumar

Backend Developer | Java | Spring Boot | React

GitHub

https://github.com/harsh09jt

LinkedIn

(Add your LinkedIn Profile)

Email

(Add your Email)

---

# ⭐ Show your support

If you found this project helpful,

⭐ Star this repository

🍴 Fork it

🛠 Contribute

It motivates further development.

---

<p align="center">
Made with ❤️ by Harsh Kumar
</p>
