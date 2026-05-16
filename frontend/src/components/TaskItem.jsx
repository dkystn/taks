function TaskItem({ task, onEdit, onDelete, onToggleStatus, isSelected, onToggleSelect }) {
	return (
		<div className={`list-group-item list-group-item-action shadow-sm mb-2 position-relative ${isSelected ? 'border-primary bg-light' : ''}`}>
			<div className="d-flex align-items-start gap-3">
				<div className="pt-1">
					<input 
						className="form-check-input border-secondary" 
						type="checkbox" 
						checked={isSelected}
						onChange={onToggleSelect}
						style={{ width: '1.2rem', height: '1.2rem', cursor: 'pointer' }}
					/>
				</div>

				<div className="flex-grow-1">
					<div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3">
						<div className="flex-fill">
							<div className="form-check form-switch mt-1">
								<input
									className="form-check-input"
									type="checkbox"
									checked={task.status === "done"}
									onChange={() => onToggleStatus(task)}
									id={`toggle-${task.id}`}
								/>
								<label className="form-check-label" htmlFor={`toggle-${task.id}`}>
									{task.status === "done" ? "Done" : "Pending"}
								</label>
							</div>
							<h5
								className={`mb-1 mt-1 ${task.status === "done" ? "text-decoration-line-through text-muted" : ""}`}
							>
								{task.title}
							</h5>
							<p
								className={`mb-0 ${task.status === "done" ? "text-muted" : "text-secondary"}`}
							>
								{task.description || "Tidak ada deskripsi"}
							</p>
						</div>

						<div className="btn-group" role="group" aria-label="task actions">
							<button
								type="button"
								className="btn btn-outline-primary btn-sm"
								onClick={() => onEdit(task)}
							>
								Edit
							</button>
							<button
								type="button"
								className="btn btn-outline-danger btn-sm"
								onClick={() => onDelete(task)}
							>
								Delete
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default TaskItem;
