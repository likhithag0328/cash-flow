const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

// Load the HTML file into a JSDOM environment
const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
let dom;
let document;
let window;

// Mock localStorage
const localStorageMock = (() => {
    let store = {};
    return {
        getItem: jest.fn(key => store[key] || null),
        setItem: jest.fn((key, value) => { store[key] = value.toString(); }),
        clear: jest.fn(() => { store = {}; }),
        removeItem: jest.fn(key => { delete store[key]; })
    };
})();
describe('Transaction Form', () => {
    beforeEach(() => {
        dom = new JSDOM(html, { runScripts: 'dangerously' });
        document = dom.window.document;
        window = dom.window;

        // Assign the mock localStorage to the JSDOM window
        Object.defineProperty(window, 'localStorage', { value: localStorageMock });

        // Reset mocks and clear localStorage before each test
        localStorageMock.clear();
        localStorageMock.getItem.mockClear();
        localStorageMock.setItem.mockClear();

        // Manually load and execute script.js after DOM is ready
        const scriptContent = fs.readFileSync(path.resolve(__dirname, '../script.js'), 'utf8');
        const scriptElement = document.createElement('script');
        scriptElement.textContent = scriptContent;
        document.body.appendChild(scriptElement);

        // Simulate DOMContentLoaded
        window.document.dispatchEvent(new window.Event('DOMContentLoaded'));
    });

    test('should add a new expense transaction', () => {
        const transactionForm = document.getElementById('transaction-form');
        const transactionNameInput = document.getElementById('transaction-name');
        const transactionAmountInput = document.getElementById('transaction-amount');
        const typeExpenseButton = document.getElementById('type-expense');
        const typeCreditButton = document.getElementById('type-credit');
        const transactionCategoryInput = document.getElementById('transaction-category');
        const transactionsList = document.getElementById('transactions');
        const totalExpensesSpan = document.getElementById('total-expenses');
        const netBalanceSpan = document.getElementById('net-balance');

        transactionNameInput.value = 'Coffee';
        transactionAmountInput.value = '3.50';
        typeExpenseButton.click(); // Simulate clicking the expense button
        transactionCategoryInput.value = 'Food';

        transactionForm.dispatchEvent(new window.Event('submit')); // Simulate form submission

        expect(transactionsList.children.length).toBe(1);
        expect(transactionsList.children[0].querySelector('span').textContent).toBe('Coffee');
        expect(transactionsList.children[0].querySelector('.amount').textContent).toBe('₹3.50');
        expect(transactionsList.children[0].classList.contains('expense')).toBe(true);
        expect(totalExpensesSpan.textContent).toBe('3.50');
        expect(netBalanceSpan.textContent).toBe('-3.50');

        // Verify localStorage was updated
        expect(localStorageMock.setItem).toHaveBeenCalledTimes(1);
        const storedTransactions = JSON.parse(localStorageMock.setItem.mock.calls[0][1]);
        expect(storedTransactions.length).toBe(1);
        expect(storedTransactions[0].name).toBe('Coffee');
        expect(storedTransactions[0].amount).toBe(3.50);
        expect(storedTransactions[0].type).toBe('expense');
        expect(storedTransactions[0].category).toBe('Food');
    });

    test('should add a new credit transaction', () => {
        const transactionForm = document.getElementById('transaction-form');
        const transactionNameInput = document.getElementById('transaction-name');
        const transactionAmountInput = document.getElementById('transaction-amount');
        const typeExpenseButton = document.getElementById('type-expense');
        const typeCreditButton = document.getElementById('type-credit');
        const transactionCategoryInput = document.getElementById('transaction-category');
        const transactionsList = document.getElementById('transactions');
        const totalCreditSpan = document.getElementById('total-credit');
        const netBalanceSpan = document.getElementById('net-balance');

        transactionNameInput.value = 'Salary';
        transactionAmountInput.value = '2000';
        typeCreditButton.click(); // Simulate clicking the credit button
        transactionCategoryInput.value = 'Work';

        transactionForm.dispatchEvent(new window.Event('submit')); // Simulate form submission

        expect(transactionsList.children.length).toBe(1);
        expect(transactionsList.children[0].querySelector('span').textContent).toBe('Salary');
        expect(transactionsList.children[0].querySelector('.amount').textContent).toBe('₹2000.00');
        expect(transactionsList.children[0].classList.contains('credit')).toBe(true);
        expect(totalCreditSpan.textContent).toBe('2000.00');
        expect(netBalanceSpan.textContent).toBe('2000.00');

        // Verify localStorage was updated
        expect(localStorageMock.setItem).toHaveBeenCalledTimes(1);
        const storedTransactions = JSON.parse(localStorageMock.setItem.mock.calls[0][1]);
        expect(storedTransactions.length).toBe(1);
        expect(storedTransactions[0].name).toBe('Salary');
        expect(storedTransactions[0].amount).toBe(2000);
        expect(storedTransactions[0].type).toBe('credit');
        expect(storedTransactions[0].category).toBe('Work');
    });

    test('should not add a transaction with invalid amount', () => {
        const transactionForm = document.getElementById('transaction-form');
        const transactionNameInput = document.getElementById('transaction-name');
        const transactionAmountInput = document.getElementById('transaction-amount');
        const transactionsList = document.getElementById('transactions');

        // No alert expected, as it will be removed from script.js
        transactionNameInput.value = 'Invalid';
        transactionAmountInput.value = '-100'; // Invalid amount

        transactionForm.dispatchEvent(new window.Event('submit'));

        expect(transactionsList.children.length).toBe(0); // No transaction added
        expect(localStorageMock.setItem).not.toHaveBeenCalled(); // localStorage not updated
    });

    test('should clear form fields after successful submission', () => {
        const transactionForm = document.getElementById('transaction-form');
        const transactionNameInput = document.getElementById('transaction-name');
        const transactionAmountInput = document.getElementById('transaction-amount');
        const typeExpenseButton = document.getElementById('type-expense');
        const typeCreditButton = document.getElementById('type-credit');
        const transactionCategoryInput = document.getElementById('transaction-category');

        transactionNameInput.value = 'Test';
        transactionAmountInput.value = '10';
        typeExpenseButton.click(); // Simulate clicking the expense button
        transactionCategoryInput.value = 'Test Category';

        transactionForm.dispatchEvent(new window.Event('submit'));

        expect(transactionNameInput.value).toBe('');
        expect(transactionAmountInput.value).toBe('');
        // Expect the expense button to be active after submission
        expect(typeExpenseButton.classList.contains('active')).toBe(true);
        expect(typeCreditButton.classList.contains('active')).toBe(false);
        expect(transactionCategoryInput.value).toBe('');
    });
});
