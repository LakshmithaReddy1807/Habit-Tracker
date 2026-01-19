export const createHabit = (name) => ({
  id: Date.now(),
  name,
  completedDates: [],
  streak: 0,
  createdAt: new Date().toISOString().split("T")[0]
});
