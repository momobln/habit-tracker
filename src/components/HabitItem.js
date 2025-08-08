import React from 'react';

function HabitItem({ habit, onToggle, onDelete }) {
  return (
    <div className={`habit-item ${habit.completed ? 'completed' : ''}`}>
      <div className="habit-info">
        <h3 className="habit-name">{habit.name}</h3>
        <div className="habit-stats">
          <span className="streak">Streak: {habit.streak} days</span>
        </div>
      </div>
      
      <div className="habit-actions">
        <button
          onClick={onToggle}
          className={`toggle-button ${habit.completed ? 'completed' : ''}`}
        >
          {habit.completed ? '✓' : '○'}
        </button>
        <button
          onClick={onDelete}
          className="delete-button"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default HabitItem;
