import HabitItem from "./HabitItem";

function HabitList({ habits, toggleHabit, deleteHabit }) {
  if (habits.length === 0) {
    return <p className="empty">No habits yet. Start today 💪</p>;
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          toggleHabit={toggleHabit}
          deleteHabit={deleteHabit}
        />
      ))}
    </div>
  );
}

export default HabitList;
