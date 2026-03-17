# 🔐 Password Vault Lite

A secure, frontend-only password manager built with modern React tools. Users can store, manage, and retrieve credentials with client-side encryption.

---

## 🚀 Live Demo

👉 *(Add your Vercel link here)*


---

## 🧠 Features

### 🔑 Authentication

* Register / Login / Logout
* Session stored using Redux Toolkit
* Token expiry with auto logout

### 🔒 Security

* AES encryption (CryptoJS) for all passwords
* No plaintext password storage

### 📦 Vault Management

* Add credentials
* View user-specific credentials
* Edit existing entries (dialog-based)
* Delete with confirmation (toast-based)

### 👁️ UX Features

* Show / Hide password
* Copy password to clipboard
* Toast notifications (react-hot-toast)
* Search (debounced)
* Sidebar navigation (multi-page layout)

---

## 🛠 Tech Stack

* **React (Vite)**
* **React Router (Data Router)**
* **Redux Toolkit** (Auth state)
* **TanStack Query** (CRUD + caching)
* **React Hook Form + Yup** (forms & validation)
* **Material UI (MUI)** (UI components)
* **CryptoJS** (AES encryption)
* **react-hot-toast** (notifications)

---

## 📁 Project Structure

```
src/
├── app/                # Redux store
├── components/         # Reusable UI (Card, Dialog, Search)
├── features/
│   ├── auth/           # authSlice
│   ├── vault/          # API + hooks
├── layouts/            # Sidebar layout
├── pages/              # Dashboard, AddVault, Login, Register
├── routes/             # Router setup (protected/public)
├── utils/              # helpers (optional)
```

---

## ⚙️ Setup Instructions

```bash
# Clone repo
git clone <your-repo-url>

# Install dependencies
npm install

# Run project
npm run dev
```

---

## 🔐 How Security Works

* Passwords are encrypted using **AES (CryptoJS)** before saving
* Only encrypted values are stored in localStorage
* Decryption happens only when needed (UI level)

---

## 🔄 State Management

| Type        | Tool Used      |
| ----------- | -------------- |
| Auth state  | Redux Toolkit  |
| Vault data  | TanStack Query |
| Persistence | localStorage   |

---

## 🔍 Search Implementation

* Client-side filtering
* Debounced input (300ms)
* No unnecessary API calls

---

## ⏳ Session Expiry

* Expiry timestamp stored on login
* Auto logout triggered:

  * On app load
  * Via interval check

---

## 📌 Important Notes

* This project uses **localStorage as a mock backend**
* No real API or database is used
* Designed for frontend machine test evaluation

---

## ⭐ Bonus Features Implemented

* ✔ Search / filter credentials
* ✔ Token expiry auto logout
* ✔ Clean architecture (custom hooks + components)
* ✔ Reusable UI components

---

## 🧪 Evaluation Checklist

* ✔ Auth flow works correctly
* ✔ Protected routes implemented
* ✔ No plaintext password storage
* ✔ CRUD operations via TanStack Query
* ✔ Good UX (loading, empty states, toast)
* ✔ Clean, scalable folder structure

---

---

##  Author

**Pranoy Acharyya**
