import { useEffect, useState } from "react";
import { getTasks } from "../services/taskService";

import {
  BookOpen,
  CheckCircle2,
  Clock3,
  ListTodo,
  Timer,
} from "lucide-react";


import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { user } = useAuth();

  const sessionHistory = JSON.parse(
    localStorage.getItem(`sessionHistory_${user?.id}`) || "[]"
  );

  const completedSessions =
    Number(localStorage.getItem(`sessions_${user?.id}`)) || 0;

  const totalStudyMinutes =
    Number(localStorage.getItem(`studyMinutes_${user?.id}`)) || 0;

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
      setError("");
    } catch (err) {
      setError("Unable to load tasks. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  // Calculate the current week's date range (Monday to Sunday)
  const currentDate = new Date();
  const weekStart = new Date(currentDate);
  const dayOffset = (currentDate.getDay() + 6) % 7;

  weekStart.setDate(currentDate.getDate() - dayOffset);
  weekStart.setHours(0, 0, 0, 0);

  const nextWeekStart = new Date(weekStart);
  nextWeekStart.setDate(weekStart.getDate() + 7);

  // Check whether a date belongs to the current week
  const isThisWeek = (date) => {
    if (!date) return false;

    const taskDate = new Date(date);
    return taskDate >= weekStart && taskDate < nextWeekStart;
  };

  // Tasks created and completed this week
  const createdThisWeek = tasks.filter(
    (task) => isThisWeek(task.createdAt)
  ).length;

  const completedThisWeek = tasks.filter(
    (task) => isThisWeek(task.completedAt)
  ).length;

  // Daily task completion counts (Monday to Sunday)
  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);

    const count = tasks.filter((task) => {
      if (!task.completedAt) return false;

      const completedDate = new Date(task.completedAt);

      return (
        completedDate.getFullYear() === date.getFullYear() &&
        completedDate.getMonth() === date.getMonth() &&
        completedDate.getDate() === date.getDate()
      );
    }).length;

    return {
      day: date.toLocaleDateString("en-IN", { weekday: "short" }),
      count,
    };
  });

  const weeklyStudyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);

    const dailyMinutes = sessionHistory
      .filter((session) => {
        const sessionDate = new Date(session.date);

        return (
          sessionDate.getFullYear() === date.getFullYear() &&
          sessionDate.getMonth() === date.getMonth() &&
          sessionDate.getDate() === date.getDate()
        );
      })
      .reduce((total, session) => total + session.minutes, 0);

    return {
      day: date.toLocaleDateString("en-IN", { weekday: "short" }),
      minutes: dailyMinutes,
    };
  });

  const maxDailyStudyMinutes = Math.max(
    ...weeklyStudyActivity.map((day) => day.minutes),
    1
  );

  const studyDates = [
    ...new Set(
      sessionHistory.map((session) => {
        const date = new Date(session.date);
        return [
          date.getFullYear(),
          String(date.getMonth() + 1).padStart(2, "0"),
          String(date.getDate()).padStart(2, "0"),
        ].join("-");
      })
    ),
  ].sort().reverse();

  const formatDate = (date) =>
    [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

  const todayDate = formatDate(new Date());

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayDate = formatDate(yesterday);

  let currentStreak = 0;

  if (studyDates.includes(todayDate) || studyDates.includes(yesterdayDate)) {
    const checkDate = studyDates.includes(todayDate)
      ? new Date()
      : yesterday;

    while (studyDates.includes(formatDate(checkDate))) {
      currentStreak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }
  }

  let longestStreak = 0;
  let streak = 0;
  let previousDate = null;

  [...studyDates].reverse().forEach((dateString) => {
    const date = new Date(`${dateString}T00:00:00`);

    if (
      previousDate &&
      (date - previousDate) / (1000 * 60 * 60 * 24) === 1
    ) {
      streak++;
    } else {
      streak = 1;
    }

    longestStreak = Math.max(longestStreak, streak);
    previousDate = date;
  });

  const studiedToday = studyDates.includes(todayDate);

  const maxDailyCompletions = Math.max(
    ...weeklyActivity.map((day) => day.count),
    1
  );

  // Get today's date in local time (YYYY-MM-DD)
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  // Calculate completion percentage
  const completionRate =
    tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

  // Count overdue pending tasks
  const overdue = tasks.filter(
    (task) => !task.completed && task.dueDate.slice(0, 10) < today
  ).length;

  // Get the next five pending tasks
  const upcomingTasks = tasks
    .filter(
      (task) =>
        !task.completed && task.dueDate.slice(0, 10) >= today
    )
    .sort((a, b) =>
      a.dueDate.slice(0, 10).localeCompare(b.dueDate.slice(0, 10))
    )
    .slice(0, 5);



  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        {loading && <p>Loading dashboard...</p>}

        {error && <p className="error-message">{error}</p>}

        <section className="welcome">
          <div>
            <span className="welcome-tag">YOUR LEARNING SPACE</span>
            <h2>Stay focused. Keep growing.</h2>
            <p>Organize your study tasks and make every day count.</p>
          </div>
          <div className="welcome-icon"><BookOpen size={65} /></div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><ListTodo /></div>
            <div>
              <p>Total Tasks</p>
              <h2>{tasks.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange"><Clock3 /></div>
            <div>
              <p>Pending Tasks</p>
              <h2>{pending}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green"><CheckCircle2 /></div>
            <div>
              <p>Completed Tasks</p>
              <h2>{completed}</h2>
            </div>
          </div>

          <div className="stat-card" >
            <div className="stat-icon red"><Clock3 /></div>
            <div>
              <p>Overdue Tasks</p>
              <h2>{overdue}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue"><CheckCircle2 /></div>
            <div>
              <p>Completion Rate</p>
              <h2>{completionRate}%</h2>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">
              <Timer />
            </div>
            <div>
              <p>Focus Sessions</p>
              <h2>{completedSessions}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <Clock3 />
            </div>
            <div>
              <p>Total Study Time</p>
              <h2>
                {Math.floor(totalStudyMinutes / 60)}h {totalStudyMinutes % 60}m
              </h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">🔥</div>
            <div>
              <p>Current Study Streak</p>
              <h2>{currentStreak} {currentStreak === 1 ? "day" : "days"}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">🏆</div>
            <div>
              <p>Longest Study Streak</p>
              <h2>{longestStreak} {longestStreak === 1 ? "day" : "days"}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">📚</div>
            <div>
              <p>Today's Study</p>
              <h2>{studiedToday ? "Completed" : "Not Started"}</h2>
            </div>
          </div>
        </section>


        <section className="weekly-section">
          <div className="section-heading">
            <div>
              <h2>Weekly Study Overview</h2>
              <p>Your study progress from Monday to Sunday.</p>
            </div>
          </div>

          <div className="weekly-stats">
            <div className="weekly-content">
              <div className="weekly-stats">
                <div className="weekly-stat-card">
                  <span>Tasks Created This Week</span>
                  <h3>{createdThisWeek}</h3>
                </div>

                <div className="weekly-stat-card">
                  <span>Tasks Completed This Week</span>
                  <h3>{completedThisWeek}</h3>
                </div>
              </div>

              <div className="weekly-chart">
                <h3>Daily Completed Tasks</h3>

                <div className="chart-bars">
                  {weeklyActivity.map((day) => {
                    const barHeight =
                      day.count === 0
                        ? 0
                        : Math.max((day.count / maxDailyCompletions) * 100, 8);

                    return (
                      <div className="chart-column" key={day.day}>
                        <span className="chart-count">{day.count}</span>

                        <div className="chart-bar-track">
                          <div
                            className="chart-bar"
                            style={{ height: `${barHeight}%` }}
                          />
                        </div>

                        <span className="chart-day">{day.day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="weekly-section">
          <div className="section-heading">
            <div>
              <h2>Weekly Study Time</h2>
              <p>Your daily focus time from Monday to Sunday.</p>
            </div>
          </div>

          <div className="weekly-chart">
            <div className="chart-bars">
              {weeklyStudyActivity.map((day) => {
                const barHeight =
                  day.minutes === 0
                    ? 0
                    : Math.max(
                      (day.minutes / maxDailyStudyMinutes) * 100,
                      8
                    );

                return (
                  <div className="chart-column" key={day.day}>
                    <span className="chart-count">{day.minutes}m</span>

                    <div className="chart-bar-track">
                      <div
                        className="chart-bar"
                        style={{ height: `${barHeight}%` }}
                      />
                    </div>

                    <span className="chart-day">{day.day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="upcoming-section">
          <div className="section-heading">
            <div>
              <h2>Upcoming Deadlines</h2>
              <p>Your next study tasks to focus on.</p>
            </div>
          </div>

          {upcomingTasks.length === 0 ? (
            <p>No upcoming deadlines. You're all caught up!</p>
          ) : (
            <div className="upcoming-list">
              {upcomingTasks.map((task) => (
                <div className="upcoming-item" key={task._id}>
                  <div className="upcoming-info">
                    <strong>{task.title}</strong>
                    <span>{task.subject}</span>
                  </div>

                  <div className="upcoming-date">
                    {new Date(task.dueDate).toLocaleDateString("en-IN")}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
