import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function Progress({ habits }) {
  const days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split("T")[0];
  }).reverse();

  const data = {
    labels: days,
    datasets: [
      {
        label: "Completed Habits",
        data: days.map(
          (day) => habits.filter(h => h.completedDates.includes(day)).length
        ),
        backgroundColor: "#6c63ff"
      }
    ]
  };

  return (
    <div className="chart">
      <h3>Weekly Progress</h3>
      <Bar data={data} />
    </div>
  );
}

export default Progress;
