import { useEffect, useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Swal from 'sweetalert2'
import api from './services/api'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedTask, setSelectedTask] = useState(null)
  const [selectedIds, setSelectedIds] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')

  function showNotification(message, icon = 'success') {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
      }
    });

    Toast.fire({
      icon: icon,
      title: message
    });
  }

  async function fetchTasks() {
    setLoading(true)
    setError('')

    try {
      const response = await api.get('/tasks')
      setTasks(response.data.data)
    } catch (err) {
      setError('Api bermasalah, silahkan hubungi Admin')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  async function handleSave(taskData) {
    setLoading(true)
    setError('')

    try {
      if (selectedTask) {
        await api.put(`/tasks/${selectedTask.id}`, {
          ...taskData,
          status: selectedTask.status || 'pending',
        })
        setSelectedTask(null)
        showNotification('Task berhasil diperbarui')
      } else {
        await api.post('/tasks', taskData)
        showNotification('Task berhasil ditambahkan')
      }
      await fetchTasks()
    } catch (err) {
      let errorMessage = 'Gagal menyimpan task. Periksa input dan coba lagi.';
      
      if (err.response && err.response.status === 422) {
        const errors = err.response.data.errors;
        errorMessage = Object.values(errors).flat().join(', ');
      } else if (err.response && err.response.data.message) {
        errorMessage = err.response.data.message;
      }
      
      showNotification(errorMessage, 'error');
      throw err;
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(task) {
    const result = await Swal.fire({
      title: 'Apakah anda yakin?',
      text: `Hapus task "${task.title}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ya, hapus!',
      cancelButtonText: 'Batal'
    });

    if (!result.isConfirmed) {
      return
    }

    setLoading(true)

    try {
      await api.delete(`/tasks/${task.id}`)
      await fetchTasks()
      showNotification('Task berhasil dihapus')
    } catch (err) {
      showNotification('Gagal menghapus task. Coba lagi.', 'error')
    } finally {
      setLoading(false)
    }
  }

  async function handleToggleStatus(task) {
    setLoading(true)
    setError('')

    try {
      await api.put(`/tasks/${task.id}`, {
        title: task.title,
        description: task.description,
        status: task.status === 'done' ? 'pending' : 'done'
      })
      await fetchTasks()
      showNotification('Status task berhasil diperbarui')
    } catch (err) {
      showNotification('Gagal memperbarui status task.', 'error')
    } finally {
      setLoading(false)
    }
  }

  function handleEdit(task) {
    setSelectedTask(task)
  }

  function handleCancel() {
    setSelectedTask(null)
  }

  function toggleSelect(id) {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  function toggleSelectAll() {
    if (selectedIds.length === tasks.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(tasks.map(t => t.id))
    }
  }

  async function handleBulkDelete() {
    if (selectedIds.length === 0) return

    const result = await Swal.fire({
      title: 'Hapus Massal?',
      text: `Hapus ${selectedIds.length} task yang dipilih?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Ya, hapus semua!',
      cancelButtonText: 'Batal'
    })

    if (!result.isConfirmed) return

    setLoading(true)
    try {
      await api.post('/tasks/bulk-delete', { ids: selectedIds })
      setSelectedIds([])
      await fetchTasks()
      showNotification(`${selectedIds.length} task berhasil dihapus`)
    } catch (err) {
      showNotification('Gagal menghapus task massal', 'error')
    } finally {
      setLoading(false)
    }
  }

  async function handleBulkUpdateStatus(status) {
    if (selectedIds.length === 0) return

    setLoading(true)
    try {
      await api.post('/tasks/bulk-status', { ids: selectedIds, status })
      setSelectedIds([])
      await fetchTasks()
      showNotification(`Status ${selectedIds.length} task berhasil diperbarui`)
    } catch (err) {
      showNotification('Gagal memperbarui status massal', 'error')
    } finally {
      setLoading(false)
    }
  }

  const pendingCount = tasks.filter(t => t.status === 'pending').length
  const doneCount = tasks.filter(t => t.status === 'done').length
  const totalCount = tasks.length

  const filteredTasks = tasks.filter(t => {
    if (statusFilter === 'all') return true
    return t.status === statusFilter
  })

  return (
    <div className="container py-4">
      <header className="mb-4">
        <p className="text-uppercase text-primary small mb-2">Task API + React</p>
        <h1 className="h2 mb-2">Task Manager</h1>
        <p className="text-muted mb-0">CRUD task sederhana dengan status pending/done dan auto refresh tanpa reload.</p>
      </header>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row gy-4">
        <div className="col-12 col-lg-4">
          <TaskForm
            onSubmit={handleSave}
            onCancel={handleCancel}
            initialData={selectedTask}
            loading={loading}
          />
        </div>

        <div className="col-12 col-lg-8">

          <div className="row g-3 mb-4">
            <div className="col-4">
              <div 
                className={`card border-0 shadow-sm text-center py-2 cursor-pointer transition-all ${statusFilter === 'all' ? 'bg-primary text-white shadow' : 'bg-white'}`}
                onClick={() => setStatusFilter('all')}
                style={{ cursor: 'pointer' }}
              >
                <div className="small fw-bold opacity-75">TOTAL</div>
                <div className="h4 mb-0">{totalCount}</div>
              </div>
            </div>
            <div className="col-4">
              <div 
                className={`card border-0 shadow-sm text-center py-2 cursor-pointer transition-all ${statusFilter === 'pending' ? 'bg-warning text-dark shadow' : 'bg-white'}`}
                onClick={() => setStatusFilter('pending')}
                style={{ cursor: 'pointer' }}
              >
                <div className="small fw-bold opacity-75">PENDING</div>
                <div className="h4 mb-0 text-dark">{pendingCount}</div>
              </div>
            </div>
            <div className="col-4">
              <div 
                className={`card border-0 shadow-sm text-center py-2 cursor-pointer transition-all ${statusFilter === 'done' ? 'bg-success text-white shadow' : 'bg-white'}`}
                onClick={() => setStatusFilter('done')}
                style={{ cursor: 'pointer' }}
              >
                <div className="small fw-bold opacity-75">SUCCESS</div>
                <div className="h4 mb-0 text-dark">{doneCount}</div>
              </div>
            </div>
          </div>

          {selectedIds.length > 0 && (
            <div className="alert alert-primary d-flex justify-content-between align-items-center mb-3 shadow-sm border-0 bg-primary text-white">
              <div className="fw-bold">
                {selectedIds.length} Task dipilih
              </div>
              <div className="d-flex gap-2">
                <button 
                  className="btn btn-sm btn-success text-light fw-bold"
                  onClick={() => handleBulkUpdateStatus('done')}
                  disabled={loading}
                >
                  Set Done
                </button>
                <button 
                  className="btn btn-sm btn-warning text-dark fw-bold"
                  onClick={() => handleBulkUpdateStatus('pending')}
                  disabled={loading}
                >
                  Set Pending
                </button>
                <button 
                  className="btn btn-sm btn-danger fw-bold"
                  onClick={handleBulkDelete}
                  disabled={loading}
                >
                  Hapus
                </button>
              </div>
            </div>
          )}

          <TaskList
            tasks={filteredTasks}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            onToggleSelectAll={toggleSelectAll}
          />
        </div>
      </div>
    </div>
  )
}

export default App
