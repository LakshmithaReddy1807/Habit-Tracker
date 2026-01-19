import { useEffect, useState } from "react";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import Progress from "./components/Progress";
import { createHabit } from "./models/habitModel";

function App() {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("habits"));
    if (saved) setHabits(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (name) => {
    setHabits([...habits, createHabit(name)]);
  };
  
  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  const toggleHabit = (id) => {
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .split("T")[0];

    setHabits(
      habits.map((habit) => {
        if (habit.id !== id) return habit;
        if (habit.completedDates.includes(today)) return habit;

        const newStreak = habit.completedDates.includes(yesterday)
          ? habit.streak + 1
          : 1;

        return {
          ...habit,
          completedDates: [...habit.completedDates, today],
          streak: newStreak
        };
      })
    );
  };

  return (
    <div className="app">
      <div className="card">
        <h1>🔥 Habit Tracker</h1>
        <p className="subtitle">Build consistency. One day at a time.</p>

        <HabitForm addHabit={addHabit} />
        <HabitList habits={habits} toggleHabit={toggleHabit} deleteHabit={deleteHabit}/>
        <Progress habits={habits} />
      </div>
    </div>
  );
}

export default App;
