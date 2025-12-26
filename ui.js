const UI = {
    render(expenses) {
        const list = document.getElementById("expenseList");
        list.innerHTML = "";

        expenses.forEach(e => {
            const li = document.createElement("li");
            li.className = "expense";

            li.innerHTML = `
                <span>${e.title} (${e.category})</span>
                <div class="actions">
                    <strong>${e.amount.toFixed(2)} DT</strong>
                    <button class="edit" data-id="${e.id}">Edit</button>
                    <button class="delete" data-id="${e.id}">Delete</button>
                </div>
            `;

            list.appendChild(li);
        });
    },

    updateTotals(expenses, month) {
        const today = new Date().toISOString().slice(0, 10);

        const daily = expenses
            .filter(e => e.date === today)
            .reduce((s, e) => s + e.amount, 0);

        const monthly = expenses
            .filter(e => e.date.startsWith(month))
            .reduce((s, e) => s + e.amount, 0);

        document.getElementById("dailyTotal").textContent =
            `${daily.toFixed(2)} DT`;

        document.getElementById("monthlyTotal").textContent =
            `${monthly.toFixed(2)} DT`;
    }
};
