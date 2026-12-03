const form = document.getElementById("transaction-form");
let transactions = [];
const saved = localStorage.getItem("transactions");
const errorEl = document.getElementById("form-error");
if (saved) {
  transactions = JSON.parse(saved);
}

const list = document.getElementById("transaction-list");
const totalIncomeEl = document.getElementById("total-income");
const totalExpensesEl = document.getElementById("total-expenses");
const balanceEl = document.getElementById("available-balance");
const countEl = document.getElementById("transactions");

function renderTransactions() {
  list.innerHTML = "";

  transactions.forEach(function (item) {
    const li = document.createElement("li");
    li.className = "transaction";

    let sign = "";
    let colorClass = "";

    if (item.type === "income") {
      sign = "+";
      colorClass = "income";
    } else {
      sign = "-";
      colorClass = "expense";
    }

    li.innerHTML = `
      <div class="transaction-info">
        <strong>${item.description}</strong>
        <span>${item.category} · ${item.date}</span>
      </div>
      <div class="transaction-amount">
        <strong class="${colorClass}">${sign}₦${item.amount.toLocaleString()}</strong>
        <span>${item.type}</span>
      </div>
    `;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      deleteTransaction(item.id);
    });
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });
}

function updateDashboard() {
  let totalIncome = 0;
  let totalExpenses = 0;

  transactions.forEach(function (item) {
    if (item.type === "income") {
      totalIncome = totalIncome + item.amount;
    } else {
      totalExpenses = totalExpenses + item.amount;
    }
  });

  const balance = totalIncome - totalExpenses;

  totalIncomeEl.textContent = "₦" + totalIncome.toLocaleString();
  totalExpensesEl.textContent = "₦" + totalExpenses.toLocaleString();
  balanceEl.textContent = "₦" + balance.toLocaleString();
  countEl.textContent = transactions.length;
}

function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}
function deleteTransaction(id) {
  transactions = transactions.filter(function (t) {
    return t.id !== id;
  });
  saveTransactions();
  renderTransactions();
  updateDashboard();
}
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const description = document.getElementById("description").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;
  const type = document.querySelector('input[name="type"]:checked').value;
  if (
    description.trim() === "" ||
    amount === "" ||
    Number(amount) <= 0 ||
    category === "" ||
    date === ""
  ) {
    errorEl.textContent =
      "Please fill every field and enter an amount above 0.";
    return;
  }
  errorEl.textContent = "";

  const transaction = {
    id: Date.now(),
    description: description,
    amount: Number(amount),
    type: type,
    category: category,
    date: date,
  };

  transactions.push(transaction);
  saveTransactions();
  renderTransactions();
  updateDashboard();
});

renderTransactions();
updateDashboard();
