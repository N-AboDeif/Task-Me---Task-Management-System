import { useState } from 'react';

export default function TaskItem({
  task,
  toggleComplete,
  deleteTask,
  addSubtask,
  toggleSubtask,
  editTask,
  deleteSubtask,
  listColor,
  lists,
  updateTaskCategory,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [subtaskInput, setSubtaskInput] = useState('');

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!subtaskInput.trim()) return;
    addSubtask(task.id, subtaskInput);
    setSubtaskInput('');
  };

  const subtasksList = task.subtasks || [];
  const completedSubtasksCount = subtasksList.filter(
    (st) => st.completed
  ).length;

  const [isEditing, setIsEditing] = useState(false);
  const [editInput, setEditInput] = useState(task.title);

  const handleSaveEdit = () => {
    editTask(task.id, editInput);
    setIsEditing(false);
  };

  return (
    <div
      className="task-wrapper"
      style={{ width: '100%', borderBottom: '1px solid #eee' }}
    >
      <div
        className="task-item"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 0',
          width: '100%',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleComplete(task.id)}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          {isEditing ? (
            <div style={{ display: 'flex', gap: '5px' }}>
              <input
                type="text"
                value={editInput}
                onChange={(e) => setEditInput(e.target.value)}
                autoFocus
                style={{
                  padding: '4px 8px',
                  borderRadius: '4px',
                  border: '1px solid #007bff',
                  fontSize: '1rem',
                }}
              />
              <button
                onClick={handleSaveEdit}
                style={{
                  background: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '4px 8px',
                  cursor: 'pointer',
                }}
              >
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditInput(task.title);
                }}
                style={{
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '4px 8px',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </div>
          ) : (
            <span
              style={{
                fontSize: '1rem',
                color: task.completed ? '#888' : 'var(--text-color)',
                textDecoration: task.completed ? 'line-through' : 'none',
              }}
            >
              {task.title}
            </span>
          )}
          {task.category && (
            <select
            value={task.category}
            onChange={(e) => updateTaskCategory(task.id, e.target.value)}
            style={{
              backgroundColor: `${listColor}33`, 
              color: listColor,
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              marginLeft: '10px',
              border: 'none',
              cursor: 'pointer',
              outline: 'none',
              textAlign: 'center'
            }}
          >
            {lists.map(list => (
              <option 
                key={list.name} 
                value={list.name} 
                style={{ color: 'var(--text-color)', backgroundColor: 'var(--bg-color)' }}
              >
                {list.name}
              </option>
            ))}
          </select>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {subtasksList.length > 0 && (
            <span
              style={{
                fontSize: '0.75rem',
                background: '#eef2f5',
                padding: '3px 8px',
                borderRadius: '12px',
                color: '#555',
              }}
            >
              {completedSubtasksCount}/{subtasksList.length} subtasks
            </span>
          )}

          <span className="date" style={{ fontSize: '0.8rem', color: '#555' }}>
            {task.date}
          </span>
          <button className="edit-btn" onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <button className="delete-btn" onClick={() => deleteTask(task.id)}>
            Delete
          </button>

          <span
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              cursor: 'pointer',
              color: '#007bff',
              fontSize: '0.9rem',
              display: 'inline-block',
              transition: 'transform 0.2s ease',
              transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
            }}
          >
            ▶
          </span>
        </div>
      </div>

      {isExpanded && (
        <div
          style={{
            padding: '12px 35px 20px',
            backgroundColor: '#fafafa',
            borderRadius: '8px',
            marginBottom: '10px',
          }}
        >
          <form
            onSubmit={handleAddSubtask}
            style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}
          >
            <input
              type="text"
              placeholder="Add a subtask..."
              value={subtaskInput}
              onChange={(e) => setSubtaskInput(e.target.value)}
              style={{
                flex: 1,
                padding: '6px 10px',
                borderRadius: '4px',
                border: '1px solid #ccc',
                fontSize: '0.85rem',
              }}
            />
            <button
              type="submit"
              style={{
                padding: '6px 12px',
                backgroundColor: '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.85rem',
              }}
            >
              Add
            </button>
          </form>
          {subtasksList.length === 0 ? (
            <p style={{ margin: 0, fontSize: '0.8rem', color: '#999' }}>
              No subtasks yet.
            </p>
          ) : (
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}
            >
              {subtasksList.map((st) => (
                <div
                  key={st.id}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <input
                    type="checkbox"
                    checked={st.completed}
                    onChange={() => toggleSubtask(task.id, st.id)}
                    style={{ cursor: 'pointer' }}
                  />
                  <span
                    style={{
                      fontSize: '0.85rem',
                      color: st.completed ? '#aaa' : '#444',
                      textDecoration: st.completed ? 'line-through' : 'none',
                    }}
                  >
                    {st.title}
                  </span>
                  <button
                    className="delete-btn"
                    onClick={() => deleteSubtask(task.id, st.id)}
                  >
                    ❌
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
