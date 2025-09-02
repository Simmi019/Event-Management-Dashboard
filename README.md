# Evently – Event Management Platform

Evently is a frontend-based **event management platform** that allows users to create accounts, manage events, and set goals. It currently integrates **Firebase Authentication** and **Firestore** for user login and data persistence.

## ✨ Features

🔑 **Firebase Authentication** (Google & Email/Password)
📊 **Saving Goals** synced with Firestore per user
📅 **Dashboard UI** with sections for events, vendors, and budget planner
🔒 **Protected Routes** (only accessible when logged in)
🎨 **Responsive UI** built with React + TailwindCSS

## 🛠 Tech Stack

**Frontend:** React (Vite)
**State Management:** Zustand (`authStore.js`)
**Styling:** TailwindCSS
**Backend/Database:** Firebase (Auth + Firestore)

## 📂 Project Structure

```
frontend/
 ┣ public/                 # Static assets
 ┣ src/
 ┃ ┣ assets/             
 ┃ ┣ AuthComponent/        
 ┃ ┣ components/           
 ┃ ┣ Dashboard/          
 ┃ ┣ pages/                
 ┃ ┣ Password/             
 ┃ ┣ services/             
 ┃ ┣ store/               
 ┃ ┣ App.jsx               
 ┃ ┣ firebaseConfig.js     
 ┃ ┣ main.jsx              
 ┃ ┗ ProtectedRoute.jsx    
 ┣ .env                    
 ┣ index.html              
 ┣ package.json
 ┣ tailwind.config.js
 ┗ vite.config.js
```

## ⚡ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/evently.git
cd evently/frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project named **Evently**.
2. Enable **Authentication** → add **Google** and/or **Email/Password** providers.
3. Create a **Firestore Database** (Start in test mode for dev).
4. Copy Firebase config from **Project Settings → SDK setup**.
5. Add it to `.env` in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key  
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com  
VITE_FIREBASE_PROJECT_ID=your_project_id  
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com  
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id  
VITE_FIREBASE_APP_ID=your_app_id  
```

6. Update `src/firebaseConfig.js`:

```js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

### 4. Run the project

```bash
npm run dev
```

## 🔒 Firestore Security Rules (basic)

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/goals/{goalId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 🚀 Future Plans

* Event scheduling & calendar integration
* Vendor directory with search & filters
* Budget planner with expense tracking
* Notifications & reminders
