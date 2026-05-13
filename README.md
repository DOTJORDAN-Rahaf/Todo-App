# Todo App

A modern and responsive Todo App built with React, Vite, and Firebase Firestore.  
The app allows users to create, view, edit, complete, and delete tasks in real time.

## Features

- Add new tasks
- Display tasks from Firebase Firestore
- Edit task title
- Mark tasks as completed
- Delete tasks
- Real-time database updates
- Dashboard cards for total, completed, and pending tasks
- Clean and responsive user interface
- Firestore REST API testing using Postman

## Technologies Used

- React
- Vite
- Firebase
- Cloud Firestore
- JavaScript
- CSS
- Postman

## CRUD Operations

The app supports full CRUD functionality using Firebase Firestore.

| Operation | Description |
|---|---|
| Create | Add a new task to Firestore |
| Read | Display tasks from Firestore in real time |
| Update | Edit task title and update task status |
| Delete | Remove a task from Firestore |

## Firebase Configuration

The Firebase configuration is stored using environment variables.

Create a `.env` file in the root directory and add the following variables:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

An `.env.example` file is included to show the required Firebase environment variables.

## Firestore Database

The app uses a Firestore collection named:

```txt
tasks
```

Each task document contains:

```txt
title
completed
createdAt
updatedAt
```

## Postman Testing

Firestore REST API requests were tested using Postman.

The Postman collection is included in the project as:

```txt
postman/Todo App API.postman_collection.json
```

Tested requests:

- Create Task
- Get All Tasks
- Update Task
- Delete Task

## How to Run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local server URL in the browser:

```txt
http://localhost:5173/
```

## Notes

The `.env` file is ignored from GitHub for security reasons.  
Use `.env.example` as a reference when setting up the project locally.

Firestore rules were configured for development and testing.  
For a production version, Firebase Authentication and secure Firestore rules should be added.