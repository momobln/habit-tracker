import React from 'react';
import HabitItem from './HabitItem';

function HabitList({ habits, onToggleHabit, onDeleteHabit }) {
  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <p>No habits yet! Add your first habit above.</p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map(habit => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggle={() => onToggleHabit(habit.id)}
          onDelete={() => onDeleteHabit(habit.id)}
        />
      ))}
    </div>
  );
}

export default HabitList;
