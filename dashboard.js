let user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    alert("You must login first!");
    window.location.href = "index.html";
}

document.getElementById("welcomeMsg").textContent =
    "Welcome, " + user.name + "!";

// Load user's expenses
let expenses = JSON.parse(localStorage.getItem(user.email + "_expenses")) || [];

const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

// Add expense
expenseForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;
    let note = document.getElementById("note").value;

    let expense = { amount, category, date, note };
    expenses.push(expense);

    localStorage.setItem(user.email + "_expenses", JSON.stringify(expenses));

    expenseForm.reset();
    renderExpenses();
});

// Display expenses + update analytics
function renderExpenses() {
    expenseList.innerHTML = "";
    let total = 0;

    expenses.forEach((exp) => {
        total += Number(exp.amount);

        let li = document.createElement("li");
        li.innerHTML = `
            <strong>₹${exp.amount}</strong> - ${exp.category} (${exp.date})<br>
            Note: ${exp.note}
        `;
        expenseList.appendChild(li);
    });

    totalDisplay.textContent = total;

    updateCategoryChart();
    updateMonthChart();
}

renderExpenses();


// CATEGORY PIE CHART
let categoryChart;

function updateCategoryChart() {
    let categoryTotals = {};

    expenses.forEach((e) => {
        categoryTotals[e.category] =
            (categoryTotals[e.category] || 0) + Number(e.amount);
    });

    let labels = Object.keys(categoryTotals);
    let data = Object.values(categoryTotals);

    if (categoryChart) categoryChart.destroy();

    categoryChart = new Chart(document.getElementById("categoryChart"), {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: ["#ff6384", "#36a2eb", "#ffcd56", "#4bc0c0", "#9966ff"],
            }]
        }
    });
}


// MONTHLY BAR CHART
let monthChart;

function updateMonthChart() {
    let monthTotals = {};

    expenses.forEach((e) => {
        let month = e.date.substring(0, 7); // YYYY-MM
        monthTotals[month] =
            (monthTotals[month] || 0) + Number(e.amount);
    });

    let labels = Object.keys(monthTotals);
    let data = Object.values(monthTotals);

    if (monthChart) monthChart.destroy();

    monthChart = new Chart(document.getElementById("monthChart"), {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Monthly Spending (₹)",
                data: data,
                backgroundColor: "#4a63e7"
            }]
        }
    });
}
