function HabitItem({ habit, toggleHabit, deleteHabit }) {
  const today = new Date().toISOString().split("T")[0];
  const done = habit.completedDates.includes(today);

  return (
    <div className={`habit ${done ? "done" : ""}`}>
      <span>{habit.name}</span>

      <div className="right">
        <span className="streak">🔥 {habit.streak}</span>

        <button onClick={() => toggleHabit(habit.id)}>
          {done ? "Done" : "Mark"}
        </button>

        <button
          className="delete"
          onClick={() => deleteHabit(habit.id)}
        >
          ❌
        </button>
      </div>
    </div>
  );
}

export default HabitItem;
