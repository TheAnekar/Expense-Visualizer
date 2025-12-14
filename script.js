let expenses = [];
const ctx = document.getElementById("expenseChart");
let expenseChart;
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const expenselist = document.getElementById("expenselist");

addBtn.addEventListener("click",()=>{
    const amount = Number(amountInput.value);
    const category = categoryInput.value;

    if (amount <= 0){
        alert("Please Enter A Valid Amount!");
        return;
    }

    const expense = {
        amount: amount,
        category:category
    };
    expenses.push(expense);
    renderExpense();
    renderChart();
    saveExpense();

    console.log(expenses);

    amountInput.value = "";

});

function renderExpense(){
    expenselist.innerHTML = "";
    expenses.forEach((expense)=>{
        const li = document.createElement("li")
        li.textContent = `${expense.category} - ${expense.amount}`;
        expenselist.appendChild(li);
    });
}

function saveExpense(){
    localStorage.setItem("expenses",JSON.stringify(expenses));
}

function loadExpense(){
    const stored = localStorage.getItem("expenses");
    if (stored){
        expenses = JSON.parse(stored);
        renderExpense();
        renderChart();
    }
}

function getCategoryTotal(){
    const totals = {};

    expenses.forEach((expense) => {
        if (totals[expense.category]){
            totals[expense.category] += expense.amount;
        }else{
            totals[expense.category] = expense.amount;
        }
    });
    return totals;
}

function renderChart(){
    const total = getCategoryTotal();

    const labels = Object.keys(total);
    const data = Object.values(total);

    if (expenseChart){
        expenseChart.destroy();
    }

    expenseChart = new Chart(ctx, {
        type:"pie",
        data: {
            labels: labels,
            datasets : [
                {
                    data: data
                }
            ]
        }
    });
}


loadExpense();