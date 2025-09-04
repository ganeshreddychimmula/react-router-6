# React Router Contacts App

This project is a contact management application built as a hands-on tutorial to explore and understand the core features of **React Router (v6+)**. It demonstrates how to build a data-driven, multi-page application with modern React practices.

The application is designed to showcase features like nested routes, data loading, form submissions, search functionality, and optimistic UI updates, all handled elegantly by React Router.

---

## ✨ Key Features

* **CRUD Functionality**: Create, Read, Update, and Delete contacts.
* **Client-Side Routing**: A seamless multi-page experience without full page reloads.
* **Data Loaders**: Fetching data for routes before they render using loader functions.
* **Data Mutations**: Handling form submissions for creating, editing, and deleting contacts with action functions.
* **Nested Routes**: A persistent layout with a sidebar and a dynamic content area that changes based on the URL.
* **Search & Filtering**: Real-time contact searching that updates the URL.
* **Pending UI States**: Visual feedback for users while data is loading or forms are being submitted.
* **Optimistic UI**: Instantly update the UI (e.g., favoriting a contact) before the background data operation completes for a faster user experience.
* **Error Handling**: Graceful error display for routes that fail to load or actions that throw errors.
* **Local Persistence**: Contact data is stored in the browser using `localforage`, simulating a backend API.

---

## 🛠️ Technologies Used

* **React**: A JavaScript library for building user interfaces.
* **Vite**: A fast and modern frontend build tool.
* **React Router**: The declarative routing library for React applications.
* **localforage**: A library for simple, asynchronous client-side data storage.
* **match-sorter**: A utility for filtering and sorting arrays based on a ranking score.
* **sort-by**: A tiny utility for sorting arrays of objects.

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

* Node.js (version 18 or higher recommended)
* npm installed

### Installation

Clone the repository:

```bash
git clone https://github.com/ganeshreddychimmula/react-router-6
cd <repository-directory>
```

Install the dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:5173](http://localhost:5173) (or the next available port). The server supports **Hot Module Replacement (HMR)**, so changes you make to the code will be reflected instantly.

### Available Scripts

* `npm run dev`: Starts the development server.
* `npm run build`: Bundles the app for production.
* `npm run lint`: Lints the project files for code quality issues.
* `npm run preview`: Serves the production build locally to preview it.
