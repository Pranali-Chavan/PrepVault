# Prepvault – Student Study Planner

Prepvault is a MERN stack-based study planner designed to help students organize their academic tasks, manage deadlines, and track their study progress in one place.

## Features

- **Dashboard:** View task statistics, study overview, and upcoming deadlines.
- **Task Management:** Create, edit, delete, and mark tasks as completed.
- **Priority Management:** Organize tasks based on priority levels.
- **Deadline Tracking:** Set due dates and identify overdue tasks.
- **Search and Filters:** Find tasks using search, priority, and status filters.
- **Progress Tracking:** Monitor task completion percentage and overall progress.
- **Study Timer:** Manage focused study sessions using timer modes.

## Tech Stack

**Frontend:**
- React.js
- JavaScript
- CSS
- Lucide React

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB Atlas
- Mongoose

**Tools:**
- Git & GitHub
- VS Code
- Postman

## Project Structure

```text
Prepvault/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Pranali-Chavan/PrepVault.git
cd PrepVault
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the server folder and add:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your MongoDB connection string.

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## Future Improvements

- User authentication and personalized study plans.
- Subject-wise task organization.
- Enhanced study analytics and progress reports.
- Additional productivity features.

## Author

**Pranali Chavan**

[GitHub](https://github.com/Pranali-Chavan)