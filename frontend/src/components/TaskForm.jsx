import { useEffect, useState } from "react";
import Swal from "sweetalert2";

function TaskForm({ initialData, onSubmit, onCancel, loading }) {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");

	useEffect(() => {
		if (initialData) {
			setTitle(initialData.title);
			setDescription(initialData.description || "");
		} else {
			setTitle("");
			setDescription("");
		}
	}, [initialData]);

	async function handleSubmit(event) {
		event.preventDefault();

		if (!title.trim()) {
			return;
		}

		try {
			await onSubmit({
				title: title.trim(),
				description: description.trim(),
			});

			if (!initialData) {
				setTitle("");
				setDescription("");
			}
		} catch (error) {
			console.error("Submission error:", error);
		}
	}

	return (
		<div className="card shadow-sm">
			<div className="card-body">
				<h5 className="card-title mb-4">
					{initialData ? "Edit Task" : "Tambah Task"}
				</h5>
				<form onSubmit={handleSubmit}>
					<div className="mb-3">
						<label className="form-label">Judul</label>
						<input
							type="text"
							className="form-control"
							value={title}
							onChange={(event) => setTitle(event.target.value)}
							placeholder="Masukkan judul"
							disabled={loading}
						/>
					</div>

					<div className="mb-3">
						<label className="form-label">Deskripsi</label>
						<textarea
							className="form-control"
							value={description}
							onChange={(event) => setDescription(event.target.value)}
							placeholder="Masukkan deskripsi"
							rows="4"
							disabled={loading}
						/>
					</div>

					<div className="d-flex gap-2 flex-wrap">
						<button
							type="submit"
							className="btn btn-primary"
							disabled={loading}
						>
							{initialData ? "Update" : "Tambah"}
						</button>
						{initialData && (
							<button
								type="button"
								className="btn btn-outline-secondary"
								onClick={onCancel}
								disabled={loading}
							>
								Batal
							</button>
						)}
					</div>
				</form>
			</div>
		</div>
	);
}

export default TaskForm;
