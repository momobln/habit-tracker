import React, { useState, useEffect } from 'react';
import HabitList from './components/HabitList';
import AddHabit from './components/AddHabit';
import './App.css';

function App() {
  const [habits, setHabits] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date().toDateString());

  // Load habits from localStorage on component mount
  useEffect(() => {
    const savedHabits = localStorage.getItem('habits');
    const savedDate = localStorage.getItem('lastVisitDate');
    const today = new Date().toDateString();

    if (savedHabits) {
      let parsedHabits = JSON.parse(savedHabits);
      
      // Reset daily completion if it's a new day
      if (savedDate !== today) {
        parsedHabits = parsedHabits.map(habit => ({
          ...habit,
          completed: false
        }));
        localStorage.setItem('lastVisitDate', today);
      }
      
      setHabits(parsedHabits);
    }
    
    setCurrentDate(today);
  }, []);

  // Save habits to localStorage whenever habits change
  useEffect(() => {
    if (habits.length > 0) {
      localStorage.setItem('habits', JSON.stringify(habits));
    }
  }, [habits]);

  const addHabit = (habitName) => {
    const newHabit = {
      id: Date.now(),
      name: habitName,
      completed: false,
      streak: 0,
      totalCompleted: 0,
      createdAt: new Date().toDateString()
    };
    setHabits([...habits, newHabit]);
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(habit => 
      habit.id === id 
        ? { 
            ...habit, 
            completed: !habit.completed,
            streak: !habit.completed ? habit.streak + 1 : Math.max(0, habit.streak - 1),
            totalCompleted: !habit.completed ? habit.totalCompleted + 1 : Math.max(0, habit.totalCompleted - 1)
          }
        : habit
    ));
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  const completedToday = habits.filter(habit => habit.completed).length;

  return (
    <div className="App">
      <header className="App-header">
        <h1>🌟 Daily Habits Tracker</h1>
        <p className="date">{currentDate}</p>
        {habits.length > 0 && (
          <div className="progress-summary">
            <span className="progress-text">
              {completedToday} of {habits.length} habits completed today
            </span>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{width: `${habits.length > 0 ? (completedToday / habits.length) * 100 : 0}%`}}
              ></div>
            </div>
          </div>
        )}
      </header>
      
      <main className="App-main">
        <AddHabit onAddHabit={addHabit} />
        <HabitList 
          habits={habits} 
          onToggleHabit={toggleHabit}
          onDeleteHabit={deleteHabit}
        />
      </main>
      
      <footer className="App-footer">
        <p>Build better habits, one day at a time! 💪</p>
      </footer>
    </div>
  );
}

export default App;
