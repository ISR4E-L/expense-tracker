// ===== VARIABLES =====
let transactions = [];
let wallet = 0;
let totalIncome = 0;
let totalExpense = 0;

// ===== SELECT ELEMENTS =====
let walletEl = document.getElementById("wallet");
let incomeEl = document.getElementById("income");
let expenseEl = document.getElementById("expenses");
let historyList = document.getElementById("historyList");
let descText = document.getElementById("descText");

let typeInput = document.getElementById("type");
let amountInput = document.getElementById("amount");
let saveBtn = document.getElementById("SaveBtn");
let clearBtn = document.getElementById("clearBtn");
let modeToggle = document.getElementById("modeToggle");
let signOutBtn = document.getElementById("signOutBtn");

// UPDATE UI
function updateUI() {
    walletEl.textContent = wallet;
    incomeEl.textContent = totalIncome;
    expenseEl.textContent = totalExpense;
}

// ADD TRANSACTION
function addTransaction() {

    let type = typeInput.value;
    let amount = Number(amountInput.value);

    if(amount <= 0){
        alert("Enter valid amount");
        return;
    }

    let transaction = { type, amount };
    transactions.push(transaction);

    if(type === "income"){
        totalIncome += amount;
        wallet += amount;
        descText.textContent = "Income added.";
    }
    else if(type === "expense"){
        totalExpense += amount;
        wallet -= amount;
        descText.textContent = "Expense added.";
    }
    else{
        wallet -= amount;
        descText.textContent = "Savings added.";
    }

    showHistory();
    updateUI();
    amountInput.value = "";
}

// HISTORY
function showHistory(){
    historyList.innerHTML = "";

    transactions.forEach(t => {
        let li = document.createElement("li");
        li.textContent = `${t.type} - ${t.amount}`;
        historyList.appendChild(li);
    });
}

// CLEAR
clearBtn.onclick = () => {
    transactions = [];
    wallet = 0;
    totalIncome = 0;
    totalExpense = 0;
    historyList.innerHTML = "";
    updateUI();
};

// SAVE
saveBtn.onclick = addTransaction;

// DARK MODE
modeToggle.onclick = () => {
    document.body.classList.toggle("dark");
};

// SIGN OUT
signOutBtn.onclick = () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
};