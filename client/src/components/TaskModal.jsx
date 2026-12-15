
import { X } from "lucide-react";

function TaskModal({
  showForm,
  editingId,
  form,
  today,
  handleChange,
  handleSubmit,
  closeForm,
}) {
  if (!showForm) return null;

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h3>{editingId ? "Edit Task" : "Create New Task"}</h3>
        <button type="button" className="close-btn" onClick={closeForm}>
          <X size={20} />
        </button>
      </div>

      <label>Task Title</label>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="e.g. Complete DBMS revision"
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="What do you need to study?"
      />

      <div className="form-grid">
        <div>
          <label>Subject</label>
          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="e.g. DBMS"
            required
          />
        </div>

        <div>
          <label>Priority</label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div>
          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            min={today}
            value={form.dueDate}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <button type="submit" className="primary-btn">
        {editingId ? "Save Changes" : "Create Task"}
      </button>
    </form>
  );
}

export default TaskModal;
