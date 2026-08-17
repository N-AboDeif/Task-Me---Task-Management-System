import { useState } from 'react';

export default function Menu({
  activeCategory,
  setActiveCategory,
  todayCount,
  searchQuery,
  setSearchQuery,
  isDarkMode,
  toggleTheme,
  tasks,
  lists,
  setLists,
  deleteList,
  isSidebarOpen,
  setIsSidebarOpen,
}) {


  const UI_COLORS = [
    '#f59e0b',
    '#10b981',
    '#8b5cf6',
    '#ec4899',
    '#14b8a6',
    '#f43f5e',
    '#84cc16',
    '#0ea5e9',
  ];

  const [showListInput, setShowListInput] = useState(false);
  const [newListInput, setNewListInput] = useState('');

  const handleAddList = () => {
    const listName = newListInput.trim();
    if (listName !== '' && !lists.some((l) => l.name === listName)) {
      const usedColors = lists.map((l) => l.color);
      const availableColors = UI_COLORS.filter((c) => !usedColors.includes(c));
      const colorPool =
        availableColors.length > 0 ? availableColors : UI_COLORS;
      const randomColor =
        colorPool[Math.floor(Math.random() * colorPool.length)];

      setLists((prevLists) => [
        ...prevLists,
        { name: listName, color: randomColor },
      ]);

      setNewListInput('');
      setShowListInput(false);
    }
  };

  return (
    <>
      <aside
        className={`sidebar ${!isSidebarOpen ? 'closed' : ''}`}
        style={{
          backgroundColor: 'var(--sidebar-bg)',
          borderRight: '1px solid var(--border-color)',
        }}
      >
        <div className="sidebar-header">
          <h2>Menu</h2>
          <span
            className="icon-btn"
            onClick={() => setIsSidebarOpen(false)}
            style={{ cursor: 'pointer', fontSize: '1.5rem' }}
          >
            ☰
          </span>{' '}
        </div>

        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search Tasks"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              backgroundColor: 'transparent',
              color: 'var(--text-color)',
              border: 'none',
              outline: 'none',
              width: '100%',
            }}
          />
        </div>

        <div className="menu-group">
          <h4>TASKS</h4>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <li
              className={activeCategory === 'Today' ? 'active' : ''}
              onClick={() => setActiveCategory('Today')}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 15px',
                backgroundColor:
                  activeCategory === 'Today'
                    ? 'rgba(0, 123, 255, 0.1)'
                    : 'transparent',
                fontWeight: activeCategory === 'Today' ? 'bold' : 'normal',
                color:
                  activeCategory === 'Today' ? '#007bff' : 'var(--text-color)',
                cursor: 'pointer',
                borderRadius: '8px',
                transition: 'all 0.2s ease',
              }}
            >
              <div className="item-left">
                <span>📄</span> Today
              </div>
              <span
                className="badge"
                style={{
                  backgroundColor: 'var(--border-color)',
                  color: 'var(--text-color)',
                }}
              >
                {todayCount}
              </span>
            </li>
          </ul>
        </div>

        <hr
          className="divider"
          style={{ borderColor: 'var(--border-color)', opacity: 0.5 }}
        />

        <div className="menu-group">
          <h4>LISTS</h4>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {lists.map((list) => {
              const count = tasks.filter(
                (task) => task.category === list.name && !task.completed
              ).length;

              return (
                <li
                  key={list.name}
                  onClick={() => setActiveCategory(list.name)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 15px',
                    backgroundColor:
                      activeCategory === list.name
                        ? `${list.color}25`
                        : 'transparent',
                    fontWeight:
                      activeCategory === list.name ? 'bold' : 'normal',
                    color:
                      activeCategory === list.name
                        ? list.color
                        : 'var(--text-color)',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div
                    className="item-left"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div
                      className="color-box"
                      style={{
                        backgroundColor: list.color,
                        width: '12px',
                        height: '12px',
                        borderRadius: '4px',
                      }}
                    ></div>
                    {list.name}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span
                      className="badge"
                      style={{
                        backgroundColor: 'var(--border-color)',
                        color: 'var(--text-color)',
                      }}
                    >
                      {count}
                    </span>
                    {list.name !== 'Personal' && list.name !== 'Work' && (
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteList(list.name);
                        }}
                        style={{
                          cursor: 'pointer',
                          fontSize: '1rem',
                          opacity: 0.6,
                        }}
                        title="Delete List"
                        onMouseEnter={(e) => (e.target.style.opacity = 1)}
                        onMouseLeave={(e) => (e.target.style.opacity = 0.6)}
                      >
                        🗑️
                      </span>
                    )}
                  </div>
                </li>
              );
            })}

            {showListInput ? (
              <li style={{ padding: '5px 15px', display: 'flex', gap: '5px' }}>
                <input
                  type="text"
                  autoFocus
                  placeholder="List Name..."
                  value={newListInput}
                  onChange={(e) => setNewListInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddList()}
                  style={{
                    flex: 1,
                    padding: '5px 10px',
                    borderRadius: '6px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'transparent',
                    color: 'var(--text-color)',
                    outline: 'none',
                  }}
                />
                <button
                  onClick={handleAddList}
                  style={{
                    background: '#28a745',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    padding: '0 10px',
                  }}
                >
                  ✔
                </button>
              </li>
            ) : (
              <li
                className="add-btn"
                onClick={() => setShowListInput(true)}
                style={{
                  padding: '10px 15px',
                  cursor: 'pointer',
                  color: 'var(--text-color)',
                  opacity: 0.8,
                }}
              >
                <div className="item-left">
                  <span>➕</span> Add New List
                </div>
              </li>
            )}
          </ul>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
          <div
            onClick={toggleTheme}
            style={{
              cursor: 'pointer',
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              padding: '10px 15px',
              borderRadius: '8px',
              backgroundColor: 'var(--border-color)',
              color: 'var(--text-color)',
            }}
          >
            <span>{isDarkMode ? '☀️' : '🌙'}</span>{' '}
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </div>
        </div>
      </aside>
    </>
  );
}
