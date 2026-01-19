import { useState } from "react";

function HabitForm({ addHabit }) {
  const [name, setName] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addHabit(name);
    setName("");
  };

  return (
    <form className="habit-form" onSubmit={submit}>
      <input
        type="text"
        placeholder="Add a new habit..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}

export default HabitForm;
