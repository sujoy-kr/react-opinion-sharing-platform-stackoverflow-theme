# OpinionOverflow

A React-based platform where users can share and vote on opinions, styled with a classic Stack Overflow theme. This project demonstrates modern React 19 hooks and patterns.

![App Screenshot](docs/app-screenshot.png)

## ⚛️ Key Concepts & Hooks

This project utilizes the latest React features for efficient state management and user feedback:

-   **`useOptimistic`**: For immediate UI updates when upvoting/downvoting (optimistic UI).
-   **`useActionState`**: To handle form submissions and server action states.
-   **`useFormStatus`**: To track pending states (e.g., disabling buttons while submitting).
-   **`use`**: For consuming the `OpinionsContext` comfortably.
-   **Context API**: For global state management of opinions.

## 🛠️ Tech Stack

-   **Frontend**: React (Vite)
-   **Backend**: Node.js (Simple JSON-based API)
-   **Styling**: Custom CSS (Stack Overflow theme generated with the help of **Google Gemini**)

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Start the Backend

The backend serves the `opinions.json` database.

```bash
cd backend
npm install
node app.js
```

### 2. Start the frontend

On the root folder

```bash
npm install
npm run dev
```
