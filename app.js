let expenses = Storage.get();
let editId = null;

const form = document.getElementById("expenseForm");
const monthFilter = document.getElementById("monthFilter");
const exportBtn = document.getElementById("exportCSV");
const list = document.getElementById("expenseList");

monthFilter.value = new Date().toISOString().slice(0, 7);

function refresh() {
    const month = monthFilter.value;
    const filtered = expenses.filter(e => e.date.startsWith(month));
    UI.render(filtered);
    UI.updateTotals(expenses, month);
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const titleVal = title.value.trim();
    const amountVal = Number(amount.value);

    if (!titleVal || amountVal <= 0) return;

    if (editId !== null) {
        expenses = expenses.map(e =>
            e.id === editId
                ? { ...e, title: titleVal, amount: amountVal, category: category.value }
                : e
        );
        editId = null;
    } else {
        expenses.push({
            id: Date.now(),
            title: titleVal,
            amount: amountVal,
            category: category.value,
            date: new Date().toISOString().slice(0, 10)
        });
    }

    Storage.save(expenses);
    form.reset();
    refresh();
});

list.addEventListener("click", e => {
    const id = Number(e.target.dataset.id);
    if (!id) return;

    if (e.target.classList.contains("delete")) {
        expenses = expenses.filter(e => e.id !== id);
        Storage.save(expenses);
        refresh();
    }

    if (e.target.classList.contains("edit")) {
        const exp = expenses.find(e => e.id === id);
        if (!exp) return;

        title.value = exp.title;
        amount.value = exp.amount;
        category.value = exp.category;
        editId = id;
    }
});

monthFilter.addEventListener("change", refresh);

exportBtn.addEventListener("click", () => {
    let csv = "Title,Amount (DT),Category,Date\n";
    expenses.forEach(e => {
        csv += `${e.title},${e.amount},${e.category},${e.date}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "expenses.csv";
    link.click();
});

refresh();
