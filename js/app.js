const amountInput = document.getElementById("amount");
const descInput = document.getElementById("description");
const categoryInput = document.getElementById("category");
const addBtn = document.getElementById("add-btn");
const clearBtn = document.getElementById("clear-btn");
const expenseList = document.getElementById("expense-list");
const totalAmount = document.getElementById("total-amount");
const filterCategory = document.getElementById("filter-category");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editingId = null;

function saveLS() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function calculateTotal(list) {
    return list.reduce((sum, item) => sum + Number(item.amount), 0);
}

function render() {
    const filter = filterCategory.value;
    const show = expenses.filter(e => filter === "All" ? true : e.category === filter);

    expenseList.innerHTML = "";

    show.forEach(exp => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
            <div>
                <strong>${exp.amount} ₹</strong> - 
                ${exp.description} <br>
                <small class="text-muted">${exp.category}</small>
            </div>
            <div>
                <button class="btn btn-sm btn-warning me-2" onclick="editExp(${exp.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteExp(${exp.id})">Delete</button>
            </div>
        `;

        expenseList.appendChild(li);
    });

    totalAmount.textContent = calculateTotal(show) + " ₹";
}

function addOrUpdate() {
    const amount = amountInput.value;
    const desc = descInput.value;
    const category = categoryInput.value;

    if (!amount || !desc) {
        alert("Enter valid details!");
        return;
    }

    if (editingId) {
        const exp = expenses.find(e => e.id === editingId);
        exp.amount = amount;
        exp.description = desc;
        exp.category = category;

        editingId = null;
        addBtn.textContent = "Add Expense";
    } else {
        expenses.push({
            id: Date.now(),
            amount,
            description: desc,
            category
        });
    }

    saveLS();
    render();
    amountInput.value = "";
    descInput.value = "";
}

function deleteExp(id) {
    expenses = expenses.filter(e => e.id !== id);
    saveLS();
    render();
}

function editExp(id) {
    const exp = expenses.find(e => e.id === id);
    amountInput.value = exp.amount;
    descInput.value = exp.description;
    categoryInput.value = exp.category;

    editingId = id;
    addBtn.textContent = "Update Expense";
}

clearBtn.onclick = () => {
    if (confirm("Clear all expenses?")) {
        expenses = [];
        saveLS();
        render();
    }
};

addBtn.onclick = addOrUpdate;
filterCategory.onchange = render;

render();
