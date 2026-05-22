# React HandsOn 1 - Documentation / README

This project is a frontend React application developed using:

* React.js
* Vite
* CSS

The project demonstrates:

* React component creation
* JSX
* Props usage
* Component reusability
* Product listing UI
* Basic styling

---

# Project Structure

```text id="s9p0n2"
react-handson-1/
│
├── public/
│   └── vite.svg
│
├── src/
│   ├── assets/
│   │   └── react.svg
│   │
│   ├── components/
│   │   ├── Product.jsx
│   │   └── Products.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

# Technologies Used

* React.js
* Vite
* JavaScript
* JSX
* CSS3

---

# Project Description

This project is a React-based product display application.

It demonstrates:

* Component-based architecture
* Reusable React components
* Passing data using props
* Product card rendering
* CSS styling

---

# Installation Steps

# Step 1: Clone Repository

```bash id="4y6r8n"
git clone <repository-link>
```

---

# Step 2: Move into Project Folder

```bash id="0x0tjq"
cd react-handson-1
```

---

# Step 3: Install Dependencies

```bash id="q0m2s1"
npm install
```

This installs all required node modules.

---

# Step 4: Start Development Server

```bash id="cjlwm1"
npm run dev
```

---

# Step 5: Open Browser

Vite provides local URL like:

```text id="8jlwm2"
http://localhost:5173
```

Open it in browser.

---

# Main Files Explanation

# main.jsx

## Purpose

Entry point of React application.

Responsible for:

* Rendering React app
* Connecting App component to DOM

Example:

```javascript id="mjlwm3"
ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
```

---

# App.jsx

## Purpose

Main parent component.

Responsible for:

* Rendering application layout
* Importing child components
* Displaying products section

---

# App.css

## Purpose

Contains styling for:

* Layout
* Product cards
* Containers
* Text styling

---

# index.css

## Purpose

Global CSS styles for entire application.

Includes:

* Body styling
* Font styling
* Margin reset

---

# Components Folder

Contains reusable React components.

---

# Product.jsx

## Purpose

Reusable product card component.

Displays:

* Product image
* Product title
* Product price/details

Uses:

* Props

Example:

```javascript id="fjlwm4"
<Product name="Laptop" price="50000" />
```

---

# Products.jsx

## Purpose

Displays multiple product cards.

Usually:

* Stores products array
* Maps through products
* Renders Product component multiple times

Example:

```javascript id="rjlwm5"
products.map((item) => (
   <Product />
))
```

---

# React Concepts Used

# Components

Application divided into reusable components.

Example:

```text id="5jlwm6"
App
 ├── Products
       ├── Product
       ├── Product
       └── Product
```

---

# JSX

HTML-like syntax inside JavaScript.

Example:

```jsx id="3jlwm7"
<h1>Hello React</h1>
```

---

# Props

Used for passing data from parent to child component.

Example:

```jsx id="2jlwm8"
<Product name="Phone" />
```

---

# CSS Styling

Used for:

* Product card design
* Layout alignment
* Responsive appearance

---

# Vite

The project uses Vite as build tool.

Advantages:

* Fast development server
* Instant refresh
* Lightweight setup

---

# package.json

Contains:

* Project metadata
* Dependencies
* Scripts

Important scripts:

```json id="6jlwm9"
"scripts": {
   "dev": "vite",
   "build": "vite build"
}
```

---

# Common Commands

# Install Dependencies

```bash id="1jlwm0"
npm install
```

---

# Run Development Server

```bash id="8jlwm1"
npm run dev
```

---

# Build Production Version

```bash id="7jlwm2"
npm run build
```

---

# Preview Production Build

```bash id="4jlwm3"
npm run preview
```

---

# Features

* React functional components
* Reusable product cards
* Component communication using props
* CSS styling
* Fast development using Vite

---

# Learning Outcomes

By completing this project, you learn:

* React project setup
* JSX syntax
* Functional components
* Props handling
* Component reusability
* CSS integration in React
* Vite basics

---

# Future Improvements

* Add React state
* Add API integration
* Add routing
* Add responsive design
* Add shopping cart functionality
* Add filtering/search

--

# How to Run in VS Code

1. Open project folder in VS Code
2. Open terminal
3. Run:

```bash id="9jlwm4"
npm install
```

4. Start project:

```bash id="0jlwm5"
npm run dev
```

5. Open generated localhost URL

---
Vercel link: https://reacthandson1.vercel.app/
