# Cash Flow Application

This is a simple client-side Cash Flow tracking application built with HTML, CSS, and JavaScript. It allows users to track both credit (income) and expense transactions, categorize them, and view a summary of their total credit, total expenses, and net balance. All data is persisted locally in the browser's `localStorage`.

## Features

*   Track income and expenses.
*   Customizable categories for transactions.
*   Client-side data persistence using `localStorage`.
*   Summary view: Total Credit, Total Expenses, Net Balance.
*   Ability to edit and delete existing transactions.
*   Responsive user interface.

## Technologies Used

*   HTML5
*   CSS3
*   Vanilla JavaScript
*   Jest (for testing)
*   JSDOM (for testing DOM interactions)

## Setup and Installation

1.  **Clone the repository:**
    ```bash
    git clone [YOUR_REPOSITORY_URL]
    cd expense-tracker
    ```
    (Note: The directory is named `expense-tracker` as per the initial setup, but the application name is "Cash Flow".)

2.  **Install dependencies:**
    This project uses `npm` for dependency management (primarily for Jest).
    ```bash
    npm install
    ```

## How to Run

1.  **Open `index.html`:**
    Simply open the `index.html` file in your web browser. All the application logic is client-side.

## Running Tests

This project uses Jest for unit and integration testing.

To run the tests, execute the following command in your terminal:
```bash
npm test
```

## Project Structure

```
.
├── __tests__/
│   ├── localStorage.test.js
│   └── transactions.test.js
├── index.html
├── jest.setup.js
├── package.json
├── package-lock.json
├── script.js
└── style.css
```

## Contributing

Feel free to fork the repository and contribute.
