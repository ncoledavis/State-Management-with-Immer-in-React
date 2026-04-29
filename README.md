# Shopping List App (React + Immer)

## Overview
This is a modern shopping list application built with React and the `useImmer` hook. It demonstrates advanced state management by simplifying updates to complex and nested data structures while maintaining immutability.

The app allows users to add, edit, delete, and organize shopping items with a clean and interactive user interface.

YouTube Link: https://youtu.be/8mGIJBGqXRg
---

## Features

- Add new shopping items  
- Edit existing items  
- Delete items  
- Sort items by category (A–Z / Z–A)  
- Persistent data using localStorage  
- Real-time form validation  
- Toast notifications for user feedback  
- Clean, responsive UI with modern styling  

---

## Key Concepts Demonstrated

- **useImmer Hook**
  - Simplifies state updates by allowing direct mutation of a draft state
  - Maintains immutability under the hood

- **Nested State Management**
  - Each item includes structured data:
    - name
    - quantity
    - details (category + notes)

- **Controlled Components**
  - Form inputs are fully managed through React state

- **Derived State**
  - Items are sorted dynamically without mutating original data

---

## Technologies Used

- React (Vite)
- JavaScript (ES6+)
- Immer / use-immer
- CSS-in-JS (inline styles)

---

## Project Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd shopping-list-immer
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the App
```bash
npm run dev
```

---

## Usage

1. Enter item details (name, quantity, category, notes)
2. Click **Add Item**
3. Use the edit button to modify items or the delete button to remove them
4. Click **Sort by Category** to organize the list
5. Data will persist automatically on refresh

---

## Purpose

This project was built as part of an assignment to demonstrate:
- Efficient state management with Immer
- Clean handling of nested data structures
- Building a user-friendly and interactive React application

---

## Future Improvements

- Group items by category
- Add animations and transitions
- Improve accessibility (keyboard support)
- Dark mode toggle

---

## Author

Cole Davis

---
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
