import { useState, useEffect } from 'react';
import { useTasks } from '../hooks/useTasks';
import TaskItem from './TaskItem';
import Menu from './Menu';

export default function ToDo() {
  // Light/Dark Mode
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const {
    tasks,
    setTasks,
    addTask,
    toggleCompleted,
    deleteTask,
    addSubtask,
    toggleSubtask,
    editTask,
    deleteSubtask,
  } = useTasks();

  const [inputValue, setInputValue] = useState('');
  const [taskCategory, setTaskCategory] = useState('Personal');
  const [taskError, setTaskError] = useState(false);

  const handleAddTask = () => {
    if (!inputValue.trim()) return setTaskError(true);
    addTask(inputValue, taskCategory);
    setTaskError(false);
    setInputValue('');
  };

  // Custom Lists
  const [lists, setLists] = useState(() => {
    try {
      const savedLists = localStorage.getItem('my_todo_lists');
      if (savedLists) {
        const parsed = JSON.parse(savedLists);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (typeof parsed[0] === 'string') {
            return parsed.map((name, index) => ({
              name,
              color:
                index === 0 ? '#ef4444' : index === 1 ? '#3b82f6' : '#10b981',
            }));
          }
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load lists from localStorage', e);
    }

    return [
      { name: 'Personal', color: '#ef4444' },
      { name: 'Work', color: '#3b82f6' },
    ];
  });


  // Deleting a List
  const deleteList = (listNameToDelete) => {
    if (listNameToDelete === 'Personal' || listNameToDelete === 'Work') {
      alert("Cannot delete default lists!");
      return;
    }

    const updatedLists = lists.filter((l) => l.name !== listNameToDelete);
    setLists(updatedLists);

    const updatedTasks = tasks.map((t) =>
      t.category === listNameToDelete ? { ...t, category: 'Personal' } : t
    );
    setTasks(updatedTasks);

    if (activeCategory === listNameToDelete) {
      setActiveCategory('Today');
    }
  };

  const updateTaskCategory = (taskId, newCategory) => {
    const updatedTasks = tasks.map((t) =>
      t.id === taskId ? { ...t, category: newCategory } : t
    );
    setTasks(updatedTasks);
  };



  useEffect(() => {
    localStorage.setItem('my_todo_lists', JSON.stringify(lists));
  }, [lists]);

  const activeListObj = lists.find((l) => l.name === taskCategory) || lists[0];

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Today');

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === 'Today' ? true : task.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.completed && !b.completed) return 1;
    if (!a.completed && b.completed) return -1;
    return 0;
  });

  const hasCompletedTasks = sortedTasks.some((task) => task.completed);

  const clearCompleted = () => {
    const remainingTasks = tasks.filter((task) => !task.completed);
    setTasks(remainingTasks);
  };

  // Category Counters
  const todayCount = tasks.filter((task) => !task.completed).length;

  const personalCount = tasks.filter(
    (task) => task.category === 'Personal' && !task.completed
  ).length;

  const workCount = tasks.filter(
    (task) => task.category === 'Work' && !task.completed
  ).length;

  // Progress Bar
  const totalTasks = tasks.length;
  const completedTasksCount = tasks.filter((task) => task.completed).length;

  const progressPercentage =
    totalTasks === 0 ? 0 : Math.round((completedTasksCount / totalTasks) * 100);

  // Check Menu
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // -----------------------------------------------------------------------------------
  // ____________________ UI ______________________\\

  return (
    <>
      <div className="app-layout">
        {/* ================= Sidebar ================= */}
        <Menu
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          todayCount={todayCount}
          personalCount={personalCount}
          workCount={workCount}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isDarkMode={isDarkMode}
          toggleTheme={() => setIsDarkMode(!isDarkMode)}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          tasks={tasks}
          lists={lists}
          setLists={setLists}
          deleteList={deleteList}
        />

        {/* ================= Main Content ================= */}
        <main
          className="main-content"
          style={{
            backgroundColor: 'var(--bg-color)',
            color: 'var(--text-color)',
          }}
        >
          <div className="main-header">
            {!isSidebarOpen && (
              <button
                onClick={() => setIsSidebarOpen(true)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  fontSize: '1.5rem',
                  color: 'var(--text-color)',
                  cursor: 'pointer',
                }}
              >
                ☰
              </button>
            )}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsSidebarOpen(true)}
              style={{
                background: 'transparent',
                border: 'none',
                fontSize: '1.5rem',
                color: 'var(--text-color)',
                cursor: 'pointer',
                display: 'none',
              }}
            >
              ☰
            </button>
            <h1>Today</h1>
            <span
              className="big-badge"
              style={{
                backgroundColor: 'var(--border-color)',
                color: 'var(--text-color)',
              }}
            >
              {tasks.filter((t) => !t.completed).length}
            </span>
          </div>

          <div
            className="add-task-input"
            style={{
              backgroundColor: 'var(--sidebar-bg)',
              borderColor: 'var(--border-color)',
            }}
          >
            <span>➕</span>
            <input
              type="text"
              placeholder="Add New Task"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setTaskError(false);
              }}
              onKeyDown={(e) => {
                e.key === 'Enter' && handleAddTask();
              }}
              required
              style={{
                backgroundColor: 'transparent',
                color: 'var(--text-color)',
                border: 'none',
                outline: 'none',
              }}
            />
            <select
              value={taskCategory}
              onChange={(e) => setTaskCategory(e.target.value)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: `1.5px solid ${isDarkMode ? 'var(--border-color)' : activeListObj.color}`,
                backgroundColor: isDarkMode ? 'var(--bg-color)' : '#f4f4f4',
                color: activeListObj.color,
                fontWeight: '600',
                fontSize: '0.85rem',
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {lists.map((list) => (
                <option
                  key={list.name}
                  value={list.name}
                  style={{
                    backgroundColor: 'var(--bg-color)',
                    color: list.color,
                    fontWeight: 'bold',
                  }}
                >
                  ● {list.name}
                </option>
              ))}
            </select>
            <button className={'add-task-btn'} onClick={handleAddTask}>
              Add
            </button>
          </div>
          {taskError && (
            <p
              style={{
                color: '#ef4444',
                fontSize: '1.2rem',
                margin: '2% 0 4% 37%',
                fontWeight: '700',
              }}
            >
              ⚠️ Please enter a task name!
            </p>
          )}

          {/* Progress Bar */}
          <div
            style={{
              marginBottom: '25px',
              padding: '20px',
              backgroundColor: 'var(--sidebar-bg)',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            >
              <span style={{ fontWeight: 'bold', color: 'var(--text-color)' }}>
                Daily Progress
              </span>
              <span
                style={{
                  fontWeight: 'bold',
                  color: progressPercentage === 100 ? '#28a745' : '#007bff',
                }}
              >
                {progressPercentage}%
              </span>
            </div>

            <div
              style={{
                width: '100%',
                height: '10px',
                backgroundColor: 'var(--border-color)',
                borderRadius: '10px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progressPercentage}%`,
                  height: '100%',
                  backgroundColor:
                    progressPercentage === 100 ? '#28a745' : '#007bff',
                  borderRadius: '10px',
                  transition: 'width 0.4s ease, background-color 0.4s ease',
                }}
              ></div>
            </div>

            {progressPercentage === 100 && totalTasks > 0 && (
              <p
                style={{
                  margin: '10px 0 0 0',
                  fontSize: '0.85rem',
                  color: '#28a745',
                  textAlign: 'center',
                }}
              >
                Well Done! You have completed all your tasks for the day.🎉
              </p>
            )}
          </div>

          <div className="tasks-container">
            {filteredTasks.length === 0 ? (
              <p
                style={{
                  textAlign: 'center',
                  color: 'var(--text-color)',
                  opacity: 0.7,
                }}
              >
                {searchQuery ? 'No tasks found.' : 'No tasks for today!🎉'}
              </p>
            ) : (
              <></>
            )}
            {sortedTasks.map((task) => {
              const taskListObj = lists.find(
                (l) => l.name === task.category
              ) || { color: '#888' };

              return (
                <TaskItem
                  key={task.id}
                  task={task}
                  listColor={taskListObj.color}
                  toggleComplete={toggleCompleted}
                  deleteTask={deleteTask}
                  addSubtask={addSubtask}
                  toggleSubtask={toggleSubtask}
                  deleteSubtask={deleteSubtask}
                  editTask={editTask}
                  lists={lists}
                  updateTaskCategory={updateTaskCategory}
                />
              );
            })}

            {hasCompletedTasks && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  marginTop: '20px',
                }}
              >
                <button
                  onClick={clearCompleted}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 16px',
                    backgroundColor: 'transparent',
                    color: '#ef4444',
                    border: '1px solid #ef4444',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#ef4444';
                    e.target.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = '#ef4444';
                  }}
                >
                  🧹 Clear Completed
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
