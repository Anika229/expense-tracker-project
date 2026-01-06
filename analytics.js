let user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    alert("Please login first!");
    window.location.href = "index.html";
}

let expenses = JSON.parse(localStorage.getItem(user.email + "_expenses")) || [];

// CATEGORY PIE CHART
let categoryChart;

function loadCategoryChart() {
    let categoryTotals = {};

    expenses.forEach(e => {
        categoryTotals[e.category] = (categoryTotals[e.category] || 0) + Number(e.amount);
    });

    let labels = Object.keys(categoryTotals);
    let data = Object.values(categoryTotals);

    if (categoryChart) categoryChart.destroy();

    categoryChart = new Chart(document.getElementById("categoryChart"), {
        type: "pie",
        data: {
            labels,
            datasets: [{
                data,
                backgroundColor: ["#ff6384", "#36a2eb", "#ffcd56", "#4bc0c0", "#9966ff"]
            }]
        },
        options: {
            maintainAspectRatio: false
        }
    });
}

// MONTH BAR CHART
let monthChart;

function loadMonthChart() {
    let monthTotals = {};

    expenses.forEach(e => {
        let month = e.date.substring(0, 7); // YYYY-MM
        monthTotals[month] = (monthTotals[month] || 0) + Number(e.amount);
    });

    let labels = Object.keys(monthTotals);
    let data = Object.values(monthTotals);

    if (monthChart) monthChart.destroy();

    monthChart = new Chart(document.getElementById("monthChart"), {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Monthly Spending (₹)",
                data,
                backgroundColor: "#4a63e7"
            }]
        },
        options: {
            maintainAspectRatio: false
        }
    });
}

// LOAD BOTH CHARTS
loadCategoryChart();
loadMonthChart();
