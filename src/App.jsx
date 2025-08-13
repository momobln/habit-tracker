import React, { useState } from 'react';
import './App.css';

function App() {
  const [habits, setHabits] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addHabit = () => {
    if (inputValue.trim()) {
      const newHabit = {
        id: Date.now(),
        name: inputValue,
        completed: false,
        streak: 0
      };
      setHabits([...habits, newHabit]);
      setInputValue('');
    }
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(habit => 
      habit.id === id 
        ? { ...habit, completed: !habit.completed }
        : habit
    ));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🌟 Daily Habits Tracker</h1>
        <p>Current habits: {habits.length}</p>
      </header>
      
      <main className="App-main">
        <div className="add-habit-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter a new habit..."
            className="habit-input"
          />
          <button onClick={addHabit} className="add-button">
            Add Habit
          </button>
        </div>

        <div className="habit-list">
          {habits.map(habit => (
            <div key={habit.id} className={`habit-item ${habit.completed ? 'completed' : ''}`}>
              <div className="habit-info">
                <h3>{habit.name}</h3>
                <p>Streak: {habit.streak} days</p>
              </div>
              <button
                onClick={() => toggleHabit(habit.id)}
                className={`toggle-button ${habit.completed ? 'completed' : ''}`}
              >
                {habit.completed ? '✓' : '○'}
              </button>
            </div>
          ))}
        </div>

        {habits.length === 0 && (
          <div className="empty-state">
            <p>No habits yet! Add your first habit above.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
