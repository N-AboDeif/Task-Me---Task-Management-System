import { useState, useEffect } from 'react';

const getTodayDate = () => {
  const today = new Date();
  return today.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }

    return [
      { id: 1, title: 'Learn React', date: getTodayDate(), completed: false },
      {
        id: 2,
        title: 'Build a todo app',
        date: getTodayDate(),
        completed: true,
      },
      {
        id: 3,
        title: 'Deploy the app',
        date: getTodayDate(),
        completed: false,
      },
      { id: 4, title: 'Get feedback', date: getTodayDate(), completed: true },
      {
        id: 5,
        title: 'Improve the UI',
        date: getTodayDate(),
        completed: false,
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskTitle, taskCategory) => {
    if (taskTitle.trim() === '') return;
    const newTask = {
      id: Date.now(),
      date: getTodayDate(),
      title: taskTitle,
      completed: false,
      subtasks: [],
      category: taskCategory || 'Personal',
    };
    setTasks([...tasks, newTask]);
  };

  const addSubtask = (taskId, subtaskTitle) => {
    if (!subtaskTitle.trim()) return;
    const newSubtask = {
      id: Date.now(),
      title: subtaskTitle,
      completed: false,
    };

    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            subtasks: [...(task.subtasks || []), newSubtask],
          };
        }
        return task;
      })
    );
  };

  const toggleSubtask = (taskId, subtaskId) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            subtasks: task.subtasks.map((st) =>
              st.id === subtaskId ? { ...st, completed: !st.completed } : st
            ),
          };
        }
        return task;
      })
    );
  };

  const toggleCompleted = (taskId) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  const editTask = (taskId, newTitle) => {
    if (!newTitle.trim()) return;

    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, title: newTitle } : task
      )
    );
  };

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
  };

  const deleteSubtask = (taskId, subtaskId) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: task.subtasks.filter((st) => st.id !== subtaskId),
        };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  return { tasks, addTask, setTasks, toggleCompleted, deleteTask , addSubtask , toggleSubtask, editTask ,deleteSubtask};
}
