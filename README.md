# Bookly - Book Management Dashboard

A simple React application to manage a library of books.

## 🚀 Features

- **Dashboard:** View a grid of all books with search functionality.
- **Add Book:** A dedicated form to add new books to the list (includes form validation).
- **Details View:** A side drawer to view full book details, including a larger cover image and rating.
- **Responsive Design:** Works on desktop and mobile.

## 🛠️ Tech Stack

- **React** (Vite)
- **Tailwind CSS** (Styling)
- **Lucide React** (Icons)
- **Vitest & React Testing Library** (Testing)

## 📦 Getting Started

1. **Install dependencies:**

   ```bash
   npm install

   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
3. **Run Tests:**

   ```bash
   npm test

   ```

Testing Notes
I have included an integration test in BookFlow.test.jsx. It covers:

Navigating to the "Add Book" page.

Successfully adding a new book to the dashboard.

Validation checks to ensure required fields are not left empty.
