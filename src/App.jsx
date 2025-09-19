// src/App.jsx

import { useState, useEffect } from 'react';
import { CalendarDaysIcon, ClockIcon, XMarkIcon, DocumentTextIcon, PencilIcon } from '@heroicons/react/24/outline';
import { PlusIcon } from '@heroicons/react/24/solid';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  
  const [taskInput, setTaskInput] = useState('');
  const [dateInput, setDateInput] = useState('');
  const [timeInput, setTimeInput] = useState('');
  const [priorityInput, setPriorityInput] = useState('Medium');

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState('');

  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault(); 
    if (taskInput.trim() === '') return;

    const newTask = { 
      id: Date.now(), 
      text: taskInput, 
      date: dateInput, 
      time: timeInput, 
      priority: priorityInput,
      completed: false 
    };
    setTasks([newTask, ...tasks]); 
    setTaskInput('');
    setDateInput('');
    setTimeInput('');
    setPriorityInput('Medium');
  };

  const handleToggleComplete = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleStartEdit = (task) => {
    setEditingTaskId(task.id);
    setEditingTaskText(task.text);
  };

  const handleSaveEdit = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, text: editingTaskText } : task
    ));
    setEditingTaskId(null); 
    setEditingTaskText('');
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  const activeTaskCount = tasks.filter(task => !task.completed).length;
  const completedTaskCount = tasks.filter(task => task.completed).length;
  const totalTaskCount = tasks.length;

  // FIX 2: The function now accepts the whole `task` object.
  const isOverdue = (task) => {
    if (!task.date) return false;
    const taskDateTime = new Date(`${task.date}T${task.time || '23:59:59'}`);
    const currentDateTime = new Date();
    // Now it can correctly check `task.completed`.
    return taskDateTime < currentDateTime && !task.completed;
  };

  return (
    <div className="bg-darkBg min-h-screen text-white font-sans flex flex-col items-center py-10 px-4">
      <div className="container mx-auto max-w-2xl">
        
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-2">Conquer Your Day</h1>
          <p className="text-slate-400 text-lg">Stay organized and productive</p>
        </header>

        <div className="bg-lightCard rounded-2xl shadow-xl p-6 mb-8 text-slate-800">
          <h2 className="text-xl font-semibold mb-4">What needs to be done today?</h2>
          <form onSubmit={handleAddTask} className="flex flex-col gap-4">
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="E.g., Design the new dashboard"
              className="w-full p-3 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accentBlue"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="relative">
                    <select
                        value={priorityInput}
                        onChange={(e) => setPriorityInput(e.target.value)}
                        className="w-full p-3 rounded-lg bg-white border border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-accentBlue pr-10"
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>
                <div className="relative">
                    <input
                        type="date"
                        value={dateInput}
                        onChange={(e) => setDateInput(e.target.value)}
                        className="w-full p-3 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accentBlue pr-10"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
                        <CalendarDaysIcon className="h-5 w-5" />
                    </div>
                </div>
                <div className="relative">
                    <input
                        type="time"
                        value={timeInput}
                        onChange={(e) => setTimeInput(e.target.value)}
                        className="w-full p-3 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accentBlue pr-10"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
                        <ClockIcon className="h-5 w-5" />
                    </div>
                </div>
            </div>
            <button
              type="submit"
              className="w-full bg-accentBlue text-white py-3 px-6 rounded-lg font-semibold hover:bg-accentBlueHover transition-colors flex items-center justify-center gap-2"
            >
              <PlusIcon className="h-5 w-5" /> Add Task
            </button>
          </form>
        </div>

        <div className="bg-darkCard rounded-2xl shadow-xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between">
          <div className="flex text-sm text-slate-300 mb-4 sm:mb-0">
            <span className="text-accentBlue font-bold mr-1">{activeTaskCount}</span> active
            <span className="mx-2">|</span>
            <span className="text-green-400 font-bold mr-1">{completedTaskCount}</span> completed
            <span className="mx-2">|</span>
            <span className="font-bold mr-1">{totalTaskCount}</span> total
          </div>
          <div className="flex gap-2 bg-slate-700 p-1 rounded-lg">
            <button
              onClick={() => setFilter('All')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${filter === 'All' ? 'bg-accentBlue text-white' : 'text-slate-300 hover:bg-slate-600'}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('Active')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${filter === 'Active' ? 'bg-accentBlue text-white' : 'text-slate-300 hover:bg-slate-600'}`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter('Completed')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${filter === 'Completed' ? 'bg-accentBlue text-white' : 'text-slate-300 hover:bg-slate-600'}`}
            >
              Completed
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-10 text-slate-400">
              <DocumentTextIcon className="h-16 w-16 mx-auto mb-4 text-slate-500" />
              <p className="text-xl font-semibold mb-2">No tasks yet</p>
              <p className="text-md">Add your first task to get started!</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <div 
                key={task.id} 
                className="bg-lightCard rounded-2xl shadow-md p-5 flex items-center justify-between text-slate-800 transition-all duration-300"
              >
                {editingTaskId === task.id ? (
                  <div className="flex-grow flex items-center gap-3">
                    <input
                      type="text"
                      value={editingTaskText}
                      onChange={(e) => setEditingTaskText(e.target.value)}
                      className="flex-grow p-2 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accentBlue"
                    />
                    <button onClick={() => handleSaveEdit(task.id)} className="text-white bg-accentBlue px-3 py-1 rounded-md hover:bg-accentBlueHover transition-colors">
                      Save
                    </button>
                    <button onClick={() => setEditingTaskId(null)} className="text-slate-600 hover:text-slate-800">
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-4 flex-grow">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleToggleComplete(task.id)}
                        className="h-6 w-6 rounded-full border-gray-300 text-accentBlue focus:ring-accentBlue cursor-pointer"
                      />
                      <div>
                        <span className={`text-lg font-medium ${task.completed ? 'line-through text-slate-500' : 'text-slate-800'}`}>
                          {task.text}
                        </span>
                        {(task.date || task.time) && (
                          <p className="text-sm text-slate-500 flex items-center gap-2">
                            {task.date && (
                                <>
                                    <CalendarDaysIcon className="h-4 w-4 inline-block" />
                                    <span>{new Date(task.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                </>
                            )}
                            {task.time && (
                                <>
                                    <ClockIcon className="h-4 w-4 inline-block" />
                                    <span>{task.time}</span>
                                </>
                            )}
                            {/* FIX 2: The function is now called with the whole `task` object. */}
                            {isOverdue(task) && (
                                <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-semibold bg-overdueBg text-overdueRed">
                                    Overdue
                                </span>
                            )}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold 
                        ${task.priority === 'Low' ? 'bg-blue-100 text-blue-800' : ''}
                        ${task.priority === 'Medium' ? 'bg-mediumPriority text-mediumPriorityText' : ''}
                        ${task.priority === 'High' ? 'bg-red-100 text-red-800' : ''}
                      `}>
                        {task.priority}
                      </span>
                      {/* FIX 1: Added the Edit button, which now calls `handleStartEdit`. */}
                      <button onClick={() => handleStartEdit(task)} className="text-slate-400 hover:text-blue-500 p-1 rounded-full transition-colors">
                        <PencilIcon className="h-5 w-5" />
                      </button>
                      <button onClick={() => handleDeleteTask(task.id)} className="text-slate-400 hover:text-red-500 p-1 rounded-full transition-colors">
                        <XMarkIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}