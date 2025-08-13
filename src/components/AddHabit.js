import React, { useState } from 'react';

function AddHabit({ onAddHabit }) {                 //function from app.js
  const [habitName, setHabitName] = useState('');   //track typs user

  const handleSubmit = (e) => {               
    e.preventDefault();
    if (habitName.trim()) {
      onAddHabit(habitName.trim());
      setHabitName('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-habit-form">
      <input
        type="text"
        value={habitName}
        onChange={(e) => setHabitName(e.target.value)}
        placeholder="Enter a new habit..."
        className="habit-input"
      />
      <button type="submit" className="add-button">
        Add Habit
      </button>
    </form>
  );
}
 
export default AddHabit;
