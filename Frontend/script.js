// ===== ROUTE OPTIMIZER =====
async function findRoute() {
  const src = document.getElementById("source").value;
  const dest = document.getElementById("destination").value;
  const resultBox = document.getElementById("result");

  if (src === dest) {
    resultBox.innerText = "Source and destination cannot be the same.";
    return;
  }

  resultBox.innerText = "Calculating optimal route...";

  try {
    const response = await fetch(
      `http://localhost:5000/route?src=${src}&dest=${dest}`,
    );

    const data = await response.json();

    if (data.error) {
      resultBox.innerText = "Error: " + data.error;
      return;
    }

    const distance = parseInt(data.distance);

    resultBox.innerText = "🚦 Shortest distance: " + distance + " units";

    // update system based on route
    updateTrafficSystem(distance);
  } catch (error) {
    resultBox.innerText = "Server not responding";
  }
}

// ===== SMART TRAFFIC SYSTEM =====

let trafficChart;

// realistic congestion generator
function generateTrafficData(base) {
  const data = [];
  for (let i = 0; i < 6; i++) {
    const variation = Math.floor(Math.random() * 40);
    data.push(base + variation);
  }
  return data;
}

// congestion logic based on route distance
function updateTrafficSystem(distance) {
  let congestionText = document.querySelectorAll(".card p")[1];
  let co2Text = document.querySelectorAll(".card p")[2];

  let baseTraffic;

  if (distance < 10) {
    congestionText.innerText = "Low";
    co2Text.innerText = "180 kg";
    baseTraffic = 80;
  } else if (distance < 25) {
    congestionText.innerText = "Moderate";
    co2Text.innerText = "120 kg";
    baseTraffic = 160;
  } else {
    congestionText.innerText = "High";
    co2Text.innerText = "60 kg";
    baseTraffic = 260;
  }

  const newData = generateTrafficData(baseTraffic);
  updateChart(newData);
}

// ===== TRAFFIC ANALYTICS CHART =====

function createChart() {
  const ctx = document.getElementById("trafficChart");

  trafficChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["8AM", "10AM", "12PM", "2PM", "4PM", "6PM"],
      datasets: [
        {
          label: "Vehicle Count",
          data: [120, 140, 180, 160, 200, 170],
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      animation: true,
    },
  });
}

function updateChart(newData) {
  trafficChart.data.datasets[0].data = newData;
  trafficChart.update();
}

// ===== LOAD SYSTEM AFTER PAGE READY =====
window.onload = () => {
  createChart();
};
