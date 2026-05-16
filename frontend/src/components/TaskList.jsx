import TaskItem from "./TaskItem";

function TaskList({ tasks, loading, onEdit, onDelete, onToggleStatus, selectedIds, onToggleSelect, onToggleSelectAll }) {
	if (loading && tasks.length === 0) {
		return <div className="alert alert-info">Memuat task...</div>;
	}

	if (tasks.length === 0) {
		return (
			<div className="alert alert-secondary">
				Belum ada task. Tambahkan task baru.
			</div>
		);
	}

	const allSelected = tasks.length > 0 && selectedIds.length === tasks.length;

	return (
		<div className="list-group">
			<div className="list-group-item bg-light border-bottom-0 rounded-top">
				<div className="form-check">
					<input
						className="form-check-input"
						type="checkbox"
						checked={allSelected}
						onChange={onToggleSelectAll}
						id="selectAll"
					/>
					<label className="form-check-label fw-bold" htmlFor="selectAll">
						Pilih Semua
					</label>
				</div>
			</div>
			{tasks.map((task) => (
				<TaskItem
					key={task.id}
					task={task}
					onEdit={onEdit}
					onDelete={onDelete}
					onToggleStatus={onToggleStatus}
					isSelected={selectedIds.includes(task.id)}
					onToggleSelect={() => onToggleSelect(task.id)}
				/>
			))}
		</div>
	);
}

export default TaskList;
