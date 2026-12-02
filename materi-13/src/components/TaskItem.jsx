import { memo } from "react";

const TaskItem = memo(function TaskItem({ tugas, onToggleStatus }) {
  return (
    <li className={`task-item ${tugas.selesai ? "is-done" : ""}`}>
      <div className="task-info">
        <span className="task-icon" aria-hidden="true">
          {tugas.selesai ? "✓" : "○"}
        </span>
        <span className="task-title">{tugas.judul}</span>
      </div>

      <button
        type="button"
        className={`btn-status ${tugas.selesai ? "btn-active" : ""}`}
        aria-pressed={tugas.selesai}
        onClick={() => onToggleStatus(tugas.id)}
      >
        {tugas.selesai ? "Aktifkan" : "Selesai"}
      </button>
    </li>
  );
});

export default TaskItem;