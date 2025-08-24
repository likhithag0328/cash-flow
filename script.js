// script.js - Main application logic

// Function to generate a unique ID for transactions
function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Function to save transactions to localStorage
function saveTransactions(transactions) {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Function to load transactions from localStorage
function loadTransactions() {
    const transactionsJSON = localStorage.getItem('transactions');
    return transactionsJSON ? JSON.parse(transactionsJSON) : [];
}

// Export functions for testing (Jest)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateUniqueId,
        saveTransactions,
        loadTransactions
    };
}

// DOMContentLoaded event listener for main application logic
document.addEventListener('DOMContentLoaded', () => {
    const transactionForm = document.getElementById('transaction-form');
    const transactionNameInput = document.getElementById('transaction-name');
    const transactionAmountInput = document.getElementById('transaction-amount');
    const typeExpenseButton = document.getElementById('type-expense');
    const typeCreditButton = document.getElementById('type-credit');
    const transactionCategoryInput = document.getElementById('transaction-category');

    let currentTransactionType = 'expense'; // Default type
    const transactionsList = document.getElementById('transactions');
    const totalCreditSpan = document.getElementById('total-credit');
    const totalExpensesSpan = document.getElementById('total-expenses');
    const netBalanceSpan = document.getElementById('net-balance');

    let transactions = loadTransactions();

    // Function to render transactions to the UI
    function renderTransactions() {
        transactionsList.innerHTML = ''; // Clear existing list
        let totalCredit = 0;
        let totalExpenses = 0;

        transactions.forEach(transaction => {
            const listItem = document.createElement('li');
            listItem.classList.add(transaction.type); // Add class for styling (expense/credit)
            listItem.dataset.id = transaction.id; // Store ID for editing/deleting

            const amountClass = transaction.type === 'credit' ? 'amount credit' : 'amount expense';

            listItem.innerHTML = `
                <div class="details">
                    <span>${transaction.name}</span>
                    <small>${transaction.category ? transaction.category : 'Uncategorized'} - ${new Date(transaction.date).toLocaleDateString()}</small>
                </div>
                <span class="${amountClass}">₹${transaction.amount.toFixed(2)}</span>
                <div class="actions">
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </div>
            `;
            transactionsList.appendChild(listItem);

            if (transaction.type === 'credit') {
                totalCredit += transaction.amount;
            } else {
                totalExpenses += transaction.amount;
            }
        });

        totalCreditSpan.textContent = totalCredit.toFixed(2);
        totalExpensesSpan.textContent = totalExpenses.toFixed(2);
        netBalanceSpan.textContent = (totalCredit - totalExpenses).toFixed(2);
    }

    // Handle form submission
    transactionForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = transactionNameInput.value.trim();
        const amount = parseFloat(transactionAmountInput.value);
        const type = currentTransactionType; // Use the selected type
        const category = transactionCategoryInput.value.trim();
        const date = new Date().toISOString(); // Current date

        if (name && !isNaN(amount) && amount > 0) {
            const newTransaction = {
                id: generateUniqueId(),
                name,
                amount,
                type,
                category,
                date
            };
            transactions.push(newTransaction);
            saveTransactions(transactions);
            renderTransactions();

            // Clear form fields
            transactionNameInput.value = '';
            transactionAmountInput.value = '';
            transactionCategoryInput.value = '';
            // No need to reset button state here, handled by click listeners
        } else {
            alert('Please enter a valid description, amount (greater than 0), and select a type.');
        }
    });

    // Handle edit/delete buttons
    transactionsList.addEventListener('click', (e) => {
        const listItem = e.target.closest('li');
        if (!listItem) return;

        const transactionId = listItem.dataset.id;

        if (e.target.classList.contains('delete-btn')) {
            transactions = transactions.filter(t => t.id !== transactionId);
            saveTransactions(transactions);
            renderTransactions();
        } else if (e.target.classList.contains('edit-btn')) {
            // Find the transaction to edit
            const transactionToEdit = transactions.find(t => t.id === transactionId);
            if (transactionToEdit) {
                // Populate form with existing data
                transactionNameInput.value = transactionToEdit.name;
                transactionAmountInput.value = transactionToEdit.amount;
                transactionCategoryInput.value = transactionToEdit.category;

                // Set the correct button as active
                if (transactionToEdit.type === 'expense') {
                    typeExpenseButton.click();
                } else {
                    typeCreditButton.click();
                }

                // Remove the old transaction
                transactions = transactions.filter(t => t.id !== transactionId);
                saveTransactions(transactions);
                renderTransactions();
            }
        }
    });

    // Handle type button clicks
    typeExpenseButton.addEventListener('click', () => {
        currentTransactionType = 'expense';
        typeExpenseButton.classList.add('active');
        typeCreditButton.classList.remove('active');
    });

    typeCreditButton.addEventListener('click', () => {
        currentTransactionType = 'credit';
        typeCreditButton.classList.add('active');
        typeExpenseButton.classList.remove('active');
    });

    // Initial render when the page loads
    renderTransactions();
});
