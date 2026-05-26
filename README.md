# HireMe - Interactive Hiring Ecosystem & Battle Arena

HireMe is a dynamic, real-time hiring ecosystem that includes a live whiteboard canvas sync, STOMP-based chat systems, and a LeetCode-style **Battle Mode Arena** featuring real JavaScript code sandbox execution.

---

## 🛠️ System Prerequisites

To run this application locally, you must have the following installed on your machine:

1. **Java Development Kit (JDK) 25**: Required to compile and run the Spring Boot backend.
2. **Node.js (v18.x or higher)**: Required for running the Angular dev server **and** to evaluate JavaScript solutions securely inside the backend code sandbox.
3. **Git**: To clone the repository.

---

## 🚀 Setup & Execution Instructions

Follow these step-by-step instructions to get the application up and running.

### Step 1: Clone the Repository

```bash
git clone https://github.com/anurajkhandagale/HireMe.git
cd HireMe
```

---

### Step 2: Build & Start the Spring Boot Backend

The backend utilizes an embedded, local file-based H2 database, which automatically creates and sets up schemas on startup.

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Build and run the server using the included Maven wrapper script:
   - **On Linux/macOS**:
     ```bash
     chmod +x mvnw
     ./mvnw spring-boot:run
     ```
   - **On Windows (Command Prompt or PowerShell)**:
     ```cmd
     .\mvnw.cmd spring-boot:run
     ```
3. The server will start and listen on port **`8081`** (e.g. `http://localhost:8081`).
   - **H2 Database Console**: You can inspect active users, code sessions, and chats at `http://localhost:8081/h2-console` (JDBC URL: `jdbc:h2:file:./data/hiremedb`, Username: `sa`, Password: `password`).

---

### Step 3: Build & Start the Angular Frontend

1. Navigate back to the root folder of the project (where `package.json` resides):
   ```bash
   cd ..
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Angular development server. We recommend running it on port **`4201`** (CORS configurations are already set up to allow both port `4200` and `4201` origins):
   ```bash
   npm run start -- --port 4201
   ```
4. Once compiled, open your browser and navigate to:
   **`http://localhost:4201`**

---

## 🏆 Key Features to Explore

- **LeetCode Battle Mode**: Filter by topics, pick a question (Easy, Medium, Hard), write JavaScript code, and click **Run Code** or **Submit Solution** to evaluate your code against the backend sandbox test suite with a detailed, tabbed console results drawer.
- **Live Whiteboard Interview**: Open the Interview panel, draw on the canvas, and watch drawing coordinates synchronize in real-time with other active sessions over WebSockets.
- **Biometric Stress Monitoring**: Real-time mock biometric charts displaying simulated stress levels.
- **OAuth Mock Flows**: Sign in with mock Google/GitHub consent providers and receive JWT tokens dynamically.
