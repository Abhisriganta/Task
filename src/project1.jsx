import React, { useState, useEffect, useContext, createContext, useMemo } from 'react';

// Styles for Material-UI like appearance
const styles = {
  app: {
    fontFamily: 'Roboto, Arial, sans-serif',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  },
  appBar: {
    backgroundColor: '#1976d2',
    color: 'white',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '24px'
  },
  filterPaper: {
    backgroundColor: 'white',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  filterGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    alignItems: 'center'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px'
  },
  select: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    backgroundColor: 'white'
  },
  tasksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px'
  },
  taskCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '16px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    height: '100%'
  },
  taskCardOverdue: {
    border: '2px solid #f44336'
  },
  taskCardCompleted: {
    opacity: 0.7
  },
  taskHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '12px'
  },
  taskTitle: {
    fontSize: '18px',
    fontWeight: '500',
    margin: 0,
    flex: 1
  },
  taskTitleCompleted: {
    textDecoration: 'line-through'
  },
  taskDescription: {
    color: '#666',
    marginBottom: '16px',
    lineHeight: '1.5'
  },
  chipContainer: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    marginBottom: '16px'
  },
  chip: {
    padding: '4px 12px',
    borderRadius: '16px',
    fontSize: '12px',
    fontWeight: '500'
  },
  chipHigh: {
    backgroundColor: '#ffebee',
    color: '#c62828'
  },
  chipMedium: {
    backgroundColor: '#fff3e0',
    color: '#ef6c00'
  },
  chipLow: {
    backgroundColor: '#e8f5e8',
    color: '#2e7d32'
  },
  chipCompleted: {
    backgroundColor: '#e8f5e8',
    color: '#2e7d32'
  },
  chipInProgress: {
    backgroundColor: '#e3f2fd',
    color: '#1565c0'
  },
  chipToDo: {
    backgroundColor: '#f5f5f5',
    color: '#666'
  },
  chipOverdue: {
    backgroundColor: '#ffebee',
    color: '#c62828'
  },
  chipDueSoon: {
    backgroundColor: '#fff3e0',
    color: '#ef6c00'
  },
  taskActions: {
    display: 'flex',
    gap: '8px',
    marginTop: 'auto'
  },
  button: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500'
  },
  buttonPrimary: {
    backgroundColor: '#1976d2',
    color: 'white'
  },
  buttonSecondary: {
    backgroundColor: '#f5f5f5',
    color: '#666'
  },
  buttonError: {
    backgroundColor: '#f44336',
    color: 'white'
  },
  iconButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  fab: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: '#1976d2',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontSize: '24px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '24px',
    width: '90%',
    maxWidth: '500px',
    maxHeight: '90vh',
    overflow: 'auto'
  },
  formGroup: {
    marginBottom: '16px'
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500'
  },
  textarea: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: 'inherit',
    resize: 'vertical',
    minHeight: '80px'
  },
  errorText: {
    color: '#f44336',
    fontSize: '12px',
    marginTop: '4px'
  },
  inputError: {
    borderColor: '#f44336'
  },
  formActions: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    marginTop: '24px'
  },
  alert: {
    padding: '12px 16px',
    borderRadius: '4px',
    marginBottom: '16px',
    backgroundColor: '#ffebee',
    color: '#c62828',
    border: '1px solid #ffcdd2'
  },
  emptyState: {
    backgroundColor: 'white',
    padding: '48px',
    textAlign: 'center',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  badge: {
    backgroundColor: '#f44336',
    color: 'white',
    borderRadius: '50%',
    padding: '2px 6px',
    fontSize: '12px',
    minWidth: '16px',
    textAlign: 'center'
  },
  statsContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  }
};

// Task Context
const TaskContext = createContext();

// Custom hook for task operations
const useTaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load tasks from memory state (localStorage simulation)
  useEffect(() => {
    try {
      // In a real app, this would be localStorage.getItem('tasks')
      // For this demo, we'll start with empty tasks
      setTasks([]);
    } catch (err) {
      setError('Failed to load tasks from storage', err);
    }
  }, []);

  const addTask = (task) => {
    setLoading(true);
    try {
      const newTask = {
        ...task,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setTasks(prev => [...prev, newTask]);
      setError(null);
    } catch (err) {
      setError('Failed to add task');
    } finally {
      setLoading(false);
    }
  };

  const updateTask = (id, updates) => {
    setLoading(true);
    try {
      setTasks(prev => prev.map(task => 
        task.id === id 
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      ));
      setError(null);
    } catch (err) {
      setError('Failed to update task');
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = (id) => {
    setLoading(true);
    try {
      setTasks(prev => prev.filter(task => task.id !== id));
      setError(null);
    } catch (err) {
      setError('Failed to delete task');
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskStatus = (id) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      const newStatus = task.status === 'Completed' ? 'To Do' : 'Completed';
      updateTask(id, { status: newStatus });
    }
  };

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    clearError: () => setError(null)
  };
};

// Task Provider Component
const TaskProvider = ({ children }) => {
  const taskManager = useTaskManager();
  return (
    <TaskContext.Provider value={taskManager}>
      {children}
    </TaskContext.Provider>
  );
};

// Hook to use task context
const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
};

// Modal Component
const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div style={styles.modal} onClick={onClose}>
      <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

// Task Form Component
const TaskForm = ({ isOpen, onClose, editTask = null }) => {
  const { addTask, updateTask, loading } = useTasks();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
    status: 'To Do'
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    if (editTask) {
      setFormData({
        title: editTask.title,
        description: editTask.description,
        dueDate: editTask.dueDate ? editTask.dueDate.split('T')[0] : '',
        priority: editTask.priority,
        status: editTask.status
      });
    } else {
      setFormData({
        title: '',
        description: '',
        dueDate: '',
        priority: 'Medium',
        status: 'To Do'
      });
    }
    setFormErrors({});
  }, [editTask, isOpen]);

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (!formData.dueDate) errors.dueDate = 'Due date is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const taskData = {
      ...formData,
      dueDate: new Date(formData.dueDate).toISOString()
    };

    if (editTask) {
      updateTask(editTask.id, taskData);
    } else {
      addTask(taskData);
    }
    onClose();
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2>{editTask ? 'Edit Task' : 'Create New Task'}</h2>
      <div onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            style={{
              ...styles.input,
              ...(formErrors.title ? styles.inputError : {})
            }}
            disabled={loading}
          />
          {formErrors.title && <div style={styles.errorText}>{formErrors.title}</div>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            style={{
              ...styles.textarea,
              ...(formErrors.description ? styles.inputError : {})
            }}
            disabled={loading}
          />
          {formErrors.description && <div style={styles.errorText}>{formErrors.description}</div>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Due Date</label>
          <input
            type="date"
            value={formData.dueDate}
            onChange={(e) => handleChange('dueDate', e.target.value)}
            style={{
              ...styles.input,
              ...(formErrors.dueDate ? styles.inputError : {})
            }}
            disabled={loading}
          />
          {formErrors.dueDate && <div style={styles.errorText}>{formErrors.dueDate}</div>}
        </div>

        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Priority</label>
            <select
              value={formData.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
              style={styles.select}
              disabled={loading}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Status</label>
            <select
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              style={styles.select}
              disabled={loading}
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        <div style={styles.formActions}>
          <button 
            type="button" 
            onClick={onClose} 
            disabled={loading}
            style={{...styles.button, ...styles.buttonSecondary}}
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit} 
            disabled={loading}
            style={{...styles.button, ...styles.buttonPrimary}}
          >
            {loading ? 'Saving...' : (editTask ? 'Update' : 'Create')}
          </button>
        </div>
      </div>
    </Modal>
  );
};

// Task Card Component
const TaskCard = ({ task }) => {
  const { deleteTask, toggleTaskStatus } = useTasks();
  const [editOpen, setEditOpen] = useState(false);

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'High': return styles.chipHigh;
      case 'Medium': return styles.chipMedium;
      case 'Low': return styles.chipLow;
      default: return styles.chipLow;
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Completed': return styles.chipCompleted;
      case 'In Progress': return styles.chipInProgress;
      case 'To Do': return styles.chipToDo;
      default: return styles.chipToDo;
    }
  };

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Completed';
  const dueSoon = new Date(task.dueDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000) && task.status !== 'Completed';

  const cardStyle = {
    ...styles.taskCard,
    ...(task.status === 'Completed' ? styles.taskCardCompleted : {}),
    ...(isOverdue ? styles.taskCardOverdue : {})
  };

  const titleStyle = {
    ...styles.taskTitle,
    ...(task.status === 'Completed' ? styles.taskTitleCompleted : {})
  };

  return (
    <>
      <div style={cardStyle}>
        <div style={styles.taskHeader}>
          <h3 style={titleStyle}>{task.title}</h3>
          <button
            style={styles.iconButton}
            onClick={() => toggleTaskStatus(task.id)}
            title={`Mark as ${task.status === 'Completed' ? 'incomplete' : 'complete'}`}
          >
            {task.status === 'Completed' ? '✓' : '○'}
          </button>
        </div>
        
        <p style={styles.taskDescription}>{task.description}</p>
        
        <div style={styles.chipContainer}>
          <span style={{...styles.chip, ...getPriorityStyle(task.priority)}}>
            {task.priority}
          </span>
          <span style={{...styles.chip, ...getStatusStyle(task.status)}}>
            {task.status}
          </span>
          {isOverdue && (
            <span style={{...styles.chip, ...styles.chipOverdue}}>
              Overdue
            </span>
          )}
          {dueSoon && !isOverdue && (
            <span style={{...styles.chip, ...styles.chipDueSoon}}>
              Due Soon
            </span>
          )}
        </div>
        
        <p style={{color: '#666', fontSize: '14px', marginBottom: '16px'}}>
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>
        
        <div style={styles.taskActions}>
          <button 
            style={{...styles.button, ...styles.buttonSecondary}}
            onClick={() => setEditOpen(true)}
          >
            ✏️ Edit
          </button>
          <button 
            style={{...styles.button, ...styles.buttonError}}
            onClick={() => deleteTask(task.id)}
          >
            🗑️ Delete
          </button>
        </div>
      </div>
      
      {editOpen && (
        <TaskForm 
          isOpen={editOpen} 
          onClose={() => setEditOpen(false)} 
          editTask={task} 
        />
      )}
    </>
  );
};

// Filter and Search Component
const TaskFilters = ({ 
  searchTerm, 
  setSearchTerm, 
  statusFilter, 
  setStatusFilter, 
  priorityFilter, 
  setPriorityFilter,
  sortBy,
  setSortBy 
}) => {
  return (
    <div style={styles.filterPaper}>
      <div style={styles.filterGrid}>
        <input
          type="text"
          placeholder="🔍 Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.input}
        />
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={styles.select}
        >
          <option value="All">All Status</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          style={styles.select}
        >
          <option value="All">All Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={styles.select}
        >
          <option value="createdAt">Sort: Date Created</option>
          <option value="dueDate">Sort: Due Date</option>
          <option value="priority">Sort: Priority</option>
          <option value="title">Sort: Title</option>
        </select>
      </div>
    </div>
  );
};

// Main Task Manager Component
const TaskManager = () => {
  const { tasks, loading, error, clearError } = useTasks();
  const [createOpen, setCreateOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt');

  // Filter and sort tasks
  const filteredTasks = useMemo(() => {
    let filtered = tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      
      return matchesSearch && matchesStatus && matchesPriority;
    });

    // Sort tasks
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'dueDate':
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'priority':
          const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'title':
          return a.title.localeCompare(b.title);
        case 'createdAt':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return filtered;
  }, [tasks, searchTerm, statusFilter, priorityFilter, sortBy]);

  // Task statistics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    const overdue = tasks.filter(t => 
      new Date(t.dueDate) < new Date() && t.status !== 'Completed'
    ).length;
    
    return { total, completed, inProgress, overdue };
  }, [tasks]);

  return (
    <div style={styles.app}>
      <header style={styles.appBar}>
        <h1 style={{margin: 0, fontSize: '24px'}}>📋 Task Manager</h1>
        <div style={styles.statsContainer}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <span>{stats.completed}/{stats.total} Complete</span>
            {stats.overdue > 0 && (
              <span style={styles.badge}>{stats.overdue}</span>
            )}
          </div>
        </div>
      </header>

      <div style={styles.container}>
        {error && (
          <div style={styles.alert}>
            {error}
            <button 
              onClick={clearError}
              style={{marginLeft: '12px', background: 'none', border: 'none', color: 'inherit', cursor: 'pointer'}}
            >
              ✕
            </button>
          </div>
        )}

        <TaskFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {loading && (
          <div style={{textAlign: 'center', padding: '24px'}}>
            <div>Loading...</div>
          </div>
        )}

        {filteredTasks.length === 0 && !loading ? (
          <div style={styles.emptyState}>
            <h3 style={{color: '#666', marginBottom: '8px'}}>
              {tasks.length === 0 ? '📝 No tasks yet' : '🔍 No tasks match your filters'}
            </h3>
            <p style={{color: '#999', margin: 0}}>
              {tasks.length === 0 ? 'Create your first task to get started!' : 'Try adjusting your search or filters'}
            </p>
          </div>
        ) : (
          <div style={styles.tasksGrid}>
            {filteredTasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}

        <button
          style={styles.fab}
          onClick={() => setCreateOpen(true)}
          title="Create new task"
        >
          ➕
        </button>

        {createOpen && (
          <TaskForm 
            isOpen={createOpen} 
            onClose={() => setCreateOpen(false)} 
          />
        )}
      </div>
    </div>
  );
};

// Main App Component with Provider
const App = () => {
  return (
    <TaskProvider>
      <TaskManager />
    </TaskProvider>
  );
};

export default App;