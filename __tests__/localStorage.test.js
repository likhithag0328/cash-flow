const { saveTransactions, loadTransactions, generateUniqueId } = require('../script.js');

describe('localStorage functions', () => {
    const MOCK_TRANSACTIONS = [
        { id: '1', name: 'Salary', amount: 1000, type: 'credit', category: 'Work', date: '2023-01-01T00:00:00.000Z' },
        { id: '2', name: 'Groceries', amount: 50, type: 'expense', category: 'Food', date: '2023-01-02T00:00:00.000Z' }
    ];

    beforeEach(() => {
        // Clear localStorage before each test
        localStorage.clear();
    });

    test('saveTransactions should store data in localStorage', () => {
        saveTransactions(MOCK_TRANSACTIONS);
        expect(localStorage.getItem('transactions')).toEqual(JSON.stringify(MOCK_TRANSACTIONS));
    });

    test('loadTransactions should retrieve data from localStorage', () => {
        localStorage.setItem('transactions', JSON.stringify(MOCK_TRANSACTIONS));
        const loadedTransactions = loadTransactions();
        expect(loadedTransactions).toEqual(MOCK_TRANSACTIONS);
    });

    test('loadTransactions should return an empty array if no data is in localStorage', () => {
        const loadedTransactions = loadTransactions();
        expect(loadedTransactions).toEqual([]);
    });

    test('generateUniqueId should return a unique string', () => {
        const id1 = generateUniqueId();
        const id2 = generateUniqueId();
        expect(id1).not.toBe(id2);
        expect(typeof id1).toBe('string');
        expect(id1.length).toBeGreaterThan(0);
    });
});
