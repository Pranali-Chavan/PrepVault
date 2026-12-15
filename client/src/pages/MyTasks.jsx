
import { useEffect, useMemo, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

import {
  BookOpen,
  Plus,
  Search,
  SlidersHorizontal,
  ListTodo,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("newest");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    description: "",
    subject: "",
    priority: "Medium",
    dueDate: "",
  };

  const [form, setForm] = useState(emptyForm);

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

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const getDateString = (date) => {
    const d = new Date(date);
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  };

  const pendingCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.filter((task) => task.completed).length;

  const overdueCount = tasks.filter(
    (task) => !task.completed && getDateString(task.dueDate) < todayString
  ).length;

  const dueTodayCount = tasks.filter(
    (task) => !task.completed && getDateString(task.dueDate) === todayString
  ).length;

  const filteredTasks = useMemo(() => {
    let result = tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.subject.toLowerCase().includes(search.toLowerCase());

      const dueDate = getDateString(task.dueDate);

      const matchesFilter =
        filter === "All" ||
        (filter === "Pending" && !task.completed) ||
        (filter === "Completed" && task.completed) ||
        (filter === "High" && task.priority === "High") ||
        (filter === "Medium" && task.priority === "Medium") ||
        (filter === "Low" && task.priority === "Low") ||
        (filter === "Overdue" && !task.completed && dueDate < todayString) ||
        (filter === "Due Today" && !task.completed && dueDate === todayString) ||
        (filter === "Upcoming" && !task.completed && dueDate > todayString);

      return matchesSearch && matchesFilter;
    });

    const priorityOrder = { High: 3, Medium: 2, Low: 1 };

    result.sort((a, b) => {
      if (sort === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (sort === "dueDate") {
        return new Date(a.dueDate) - new Date(b.dueDate);
      }

      if (sort === "priority") {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }

      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return result;
  }, [tasks, search, filter, sort, todayString]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateTask(editingId, form);
      } else {
        await createTask(form);
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      subject: task.subject,
      priority: task.priority,
      dueDate: getDateString(task.dueDate),
    });
    setShowForm(true);
  };

  const handleComplete = async (task) => {
    try {
      await updateTask(task._id, {
        completed: !task.completed,
      });
      await loadTasks();
    } catch (err) {
      setError("Unable to update task.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTask(id);
      await loadTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  const openNewForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const clearFilters = () => {
    setSearch("");
    setFilter("All");
    setSort("newest");
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header />

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>My Study Tasks</h2>
              <p>Manage and track your learning activities.</p>
            </div>

            <button className="primary-btn" onClick={openNewForm}>
              <Plus size={18} /> Add New Task
            </button>
          </div>

          <div className="task-overview">
            <div className="task-overview-card">
              <ListTodo size={20} />
              <div><span>Total Tasks</span><strong>{tasks.length}</strong></div>
            </div>
            <div className="task-overview-card">
              <Clock size={20} />
              <div><span>Pending</span><strong>{pendingCount}</strong></div>
            </div>
            <div className="task-overview-card">
              <CheckCircle2 size={20} />
              <div><span>Completed</span><strong>{completedCount}</strong></div>
            </div>
            <div className="task-overview-card">
              <AlertCircle size={20} />
              <div><span>Overdue</span><strong>{overdueCount}</strong></div>
            </div>
          </div>

          <TaskModal
            showForm={showForm}
            editingId={editingId}
            form={form}
            today={todayString}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            closeForm={closeForm}
          />

          <div className="task-toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks or subjects..."
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Overdue">Overdue</option>
              <option value="Due Today">Due Today</option>
              <option value="Upcoming">Upcoming</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="filter-select"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
            </select>

            <button className="clear-filter-btn" onClick={clearFilters}>
              <SlidersHorizontal size={16} /> Clear
            </button>
          </div>

          <div className="task-result-label">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </div>

          {error && <p className="error-message">{error}</p>}

          {loading ? (
            <p className="empty-state">Loading your tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <BookOpen size={38} />
              <h3>No tasks found</h3>
              <p>Try changing your filters or add a study task.</p>
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onComplete={handleComplete}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default MyTasks;
