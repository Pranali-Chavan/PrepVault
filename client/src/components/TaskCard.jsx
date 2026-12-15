
import { Pencil, Trash2 } from "lucide-react";

function TaskCard({ task, onComplete, onEdit, onDelete }) {
  return (
    <div className={`task-card ${task.completed ? "is-completed" : ""}`}>
      <div className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onComplete(task)}
        />
      </div>

      <div className="task-details">
        <h3>{task.title}</h3>
        <p>{task.description || task.subject}</p>

        <div className="task-meta">
          <span className="subject-tag">{task.subject}</span>

          <span className={`priority-tag ${task.priority.toLowerCase()}`}>
            {task.priority} Priority
          </span>

          <span className="due-date">
            Due: {new Date(task.dueDate).toLocaleDateString("en-IN")}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button onClick={() => onEdit(task)} title="Edit task">
          <Pencil size={17} />
        </button>

        <button onClick={() => onDelete(task._id)} title="Delete task">
          <Trash2 size={17} />
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
