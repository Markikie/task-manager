interface TaskFilterProps {
  filter: "all" | "completed" | "pending";
  setFilter: (filter: "all" | "completed" | "pending") => void;
  sortBy: "dueDate" | "priority" | "createdAt";
  setSortBy: (sortBy: "dueDate" | "priority" | "createdAt") => void;
  taskCount: {
    total: number;
    completed: number;
    pending: number;
  };
}

function TaskFilter({
  filter,
  setFilter,
  sortBy,
  setSortBy,
  taskCount,
}: TaskFilterProps) {
  return (
    <div className="task-filter">
      <div className="filter-section">
        <h3>Filter Tasks</h3>
        <div className="filter-buttons">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All ({taskCount.total})
          </button>
          <button
            className={filter === "pending" ? "active" : ""}
            onClick={() => setFilter("pending")}
          >
            Pending ({taskCount.pending})
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed ({taskCount.completed})
          </button>
        </div>
      </div>

      <div className="sort-section">
        <label htmlFor="sort">Sort by:</label>
        <select
          id="sort"
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value as "dueDate" | "priority" | "createdAt")
          }
        >
          <option value="createdAt">Created Date</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
        </select>
      </div>
    </div>
  );
}

export default TaskFilter;
