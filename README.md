# MERN Stack Assessment: Course Compass

A full-stack MERN application developed for course discovery. It features an admin dashboard for CSV uploads, Redis for caching, and Google Gemini for AI-driven course matching.

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB
- Redis
- Gemini API Key

### Setup
1. **Clone the repo**
2. **Backend Setup:**
   ```bash
   cd server
   npm install
   # Create .env and add MONGODB_URI, REDIS_URL, and GEMINI_API_KEY
   npm start
   ```
3. **Frontend Setup:**
   ```bash
   cd client
   npm install
   npm run dev
   ```

## Features

- **JWT Authentication:** Secure admin login and course management.
- **CSV Data Ingestion:** Admin dashboard allows bulk upload of course data via CSV.
- **AI Recommendation Engine:** Powered by Google Gemini, suggesting personalized learning paths based on user interests.
- **Redis Caching:** High-performance caching for course search results to reduce database load.
- **Modern UI:** Built with Next.js, Tailwind CSS, and Shadcn UI.

## Docker Deployment
Run the entire stack with a single command:
```bash
docker-compose up --build
```
Once built, the platforms are accessible at:
- **Frontend App**: `http://localhost:9002`
- **Backend API**: `http://localhost:5001`

---

## Testing & Evaluation Guide

To fully test the capabilities of this platform, please follow these steps:

### 1. Database Seeding (Admin Login & Data Upload)
To automatically register the admin user and upload the parsing data (`course_template.csv`) to MongoDB, a setup script has been provided. After the Docker container has started, run:
```bash
# In an adjacent terminal window at the root
npm i axios form-data
node setup_test.js
```
*(This script logs in to get the admin JWT token and automatically hits the file-upload endpoint to insert the courses).*

### 2. Admin Portal Access
You can manually log into the Admin portal to upload files.
- **Login URL:** `http://localhost:9002/admin/login`
- **Email:** `test@email.com`
- **Password:** `Admin@123`

### 3. AI Module Verification
Navigate to `http://localhost:9002/course-match` and type an interest (e.g., *"I want to learn business managing and AI"*). The backend passes your query to the Gemini API to generate custom course recommendations based on the existing database.

---

## Kafka conceptual Integration (Activity Logging)
In a scaled version of this app, Kafka would be used for **Asynchronous Activity Logging**:
1. **Producer:** When a user searches or views a course, a "CourseView" event is produced to a Kafka topic.
2. **Buffer:** Kafka acts as a message broker, ensuring data isn't lost during high traffic.
3. **Consumer:** An Analytics Service consumes these events from the topic to:
   - Update user interest profiles (for better AI recommendations).
   - Generate "Trending Courses" metrics.
   - Send data to a Data Warehouse without slowing down the main API.

## CI/CD Pipeline
The included Dockerfile supports a CI/CD pipeline (e.g., GitHub Actions):
1. **Lint & Test:** Run ESLint and unit tests.
2. **Build Image:** Build the multi-stage Docker image.
3. **Push:** Push to Docker Hub or AWS ECR.
4. **Deploy:** Trigger a rolling update on a Linux Host using PM2 or Kubernetes.
