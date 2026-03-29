let steps = 0;
let energy = 0;

let chart;
let energyData = [];

/* STEP */
function addStep() {
  steps++;
  energy += 0.5;

  document.getElementById("steps").innerText = steps;
  document.getElementById("energy").innerText = energy.toFixed(1);

  updateChart();
}

/* ENERGY USE */
function useEnergy(type) {
  let status = document.getElementById("status");

  if (type === "light" && energy >= 5) {
    energy -= 5;
    status.innerText = "💡 Light ON";
  } else if (type === "phone" && energy >= 10) {
    energy -= 10;
    status.innerText = "📱 Phone Charged";
  } else if (type === "screen" && energy >= 15) {
    energy -= 15;
    status.innerText = "🖥 Screen Running";
  } else {
    status.innerText = "⚠ Not enough energy";
  }

  document.getElementById("energy").innerText = energy.toFixed(1);
}

/* THEME */
function toggleTheme() {
  document.body.classList.toggle("light");
}

/* CHART INIT */
window.onload = function () {
  const ctx = document.getElementById("chart");
  if (!ctx) return;

  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: 'Energy Generated',
        data: energyData,
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34,197,94,0.2)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      plugins: {
        legend: {
          labels: { color: 'white' }
        }
      },
      scales: {
        x: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } },
        y: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } }
      }
    }
  });
};

/* UPDATE CHART */
function updateChart() {
  if (!chart) return;

  energyData.push(energy);
  chart.data.labels.push(steps);
  chart.update();
}