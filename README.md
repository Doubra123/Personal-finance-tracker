# Personal Finance Tracker

A responsive web app for recording income and expenses, tracking your available balance, and reviewing your transaction history. Built as the Week 1 project of a web development internship.

## Features

- Dashboard with four summary cards: Total Income, Total Expenses, Available Balance and Transactions
- Add income and expense transactions with a description, amount, type, category and date
- Transaction history with income and expenses colour-coded (green and red)
- Delete transactions you no longer need
- Figures recalculate automatically when a transaction is added or deleted
- Data saved with localStorage, so transactions remain after a refresh
- Form validation with a clear error message
- Responsive layout for mobile and desktop
- Labels on every form field and visible keyboard focus indicators

## Technologies Used

- HTML5 (semantic structure)
- CSS3 (Flexbox, Grid, responsive layout)
- Vanilla JavaScript (DOM manipulation, events, arrays and objects)
- localStorage

## How to Run Locally

1. Clone the repository:
   ```
   git clone https://github.com/Doubra123/personal-finance-tracker.git
   ```
2. Open the `personal-finance-tracker` folder.
3. Open `index.html` in your browser. You can also use the Live Server extension in VS Code.

No installation or build step is needed.

## Project Structure

```
personal-finance-tracker/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
└── README.md
```

## Challenges and How I Resolved Them

1. CSS rules that did nothing. My layout didn't change because I forgot the dot in front of class names (`header-top` instead of `.header-top`). Adding the dot fixed it. A missing `solid` in `border: 1px #333` also meant my input borders never appeared.
2. Messy function structure. I accidentally put functions and an event listener inside another function, so the dashboard didn't update. I fixed it by giving each function its own place: `renderTransactions`, `updateDashboard`, `saveTransactions` and `deleteTransaction`.

## What I Learned

1. HTML, CSS and JavaScript connect through ids and classes. The names must match exactly, and a small spelling mistake can break a feature.
2. The browser console is a debugging tool. It shows the exact line where something fails, and `console.log` lets me check my data at each step.
3. Arrays and objects store my data. Each transaction is an object, and I used `push`, `forEach` and `filter` to add, display and delete them.
4. Validation matters. The number input blocks letters, but it doesn't stop empty or negative values, so I added my own checks and an error message.
5. Building step by step works. Testing each small piece before moving on made bugs much easier to find.

PS: I used an AI assistant for explanations, debugging help and code reviews, as the brief allows. I wrote and tested the code myself.

## Future Improvements

- More validation, designs and extra features
- Share the app with a few people and use their feedback to improve it

#

- **Author:** Doubra
- **Programme:** Personal Front-end Web Development Internship
- **Module:** Week 1 – Personal Finance Tracker
