# Counter App – React useState

A simple React Counter Application built with **Vite + React**.

## Features

- Display a counter value on screen
- **Increment** button to increase the count by 1
- **Decrement** button to decrease the count by 1
- **Reset** button to return the count to 0
- Dynamic UI updates on every button click

## Concepts Covered

| Concept | Description |
|---|---|
| `useState` Hook | Stores and manages the counter value |
| Functional Components | `Counter` is a pure function-based React component |
| Event Handling | `onClick` handlers trigger state updates |
| Re-rendering | React automatically re-renders when state changes |

## Folder Structure

```
counter-app/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              ← React DOM entry point
    ├── App.jsx               ← Root component
    └── components/
        ├── Counter.jsx       ← Counter logic & UI
        └── Counter.css       ← Styles for the counter
```

## How It Works

```jsx
const [count, setCount] = useState(0);

const increment = () => setCount(count + 1);
const decrement = () => setCount(count - 1);
const reset     = () => setCount(0);
```

1. `useState(0)` initializes the counter to `0`.
2. Clicking a button calls the corresponding handler.
3. The handler updates the state via `setCount`.
4. React detects the state change and re-renders the component with the new value.

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)
