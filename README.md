# ☕ Cafe Minimalist

A modern, full-stack web application designed for a premium cafe experience. This project features a responsive menu interface, dynamic pricing localization, and a seamless "single-page application" feel using a decoupled frontend and backend.

# Screenshot
<img width="1920" height="905" alt="Screenshot 2026-01-30 201905" src="https://github.com/user-attachments/assets/d756392f-ca69-4e7f-8b0d-a33b3468e316" />



## 🚀 Key Features

* **Dynamic Menu System:** Real-time data fetching from a Node.js/Express backend.
* **Modern UI/UX:** Built with **React** and styled with **Tailwind CSS** for a clean, glass-morphism aesthetic.
* **Responsive Design:** Fully adaptive grid layout that works beautifully on mobile, tablet, and desktop.
* **Localization:** Pricing display customized for the Indian market (₹ INR).
* **Interactive Components:** Hover effects, smooth page transitions, and selected states for menu items.

## 🛠️ Tech Stack

### **Frontend (Client)**
* **React.js (Vite):** For lightning-fast UI rendering.
* **Tailwind CSS:** For utility-first, responsive styling.
* **PostCSS:** For advanced CSS processing.

### **Backend (Server)**
* **Node.js:** Runtime environment.
* **Express.js:** Web framework for handling API requests.
* **CORS:** To handle secure cross-origin resource sharing.

---

## ⚙️ How to Run Locally

Follow these steps to get the project running on your machine.

### **1. Clone the Repository**
```bash
git clone [https://github.com/YOUR-USERNAME/cafe-minimalist.git](https://github.com/YOUR-USERNAME/cafe-minimalist.git)
cd cafe-minimalist
2. Setup the Backend (The Kitchen)
Open a terminal and run:

Bash
cd server
npm install
node index.js
The server will start on http://localhost:5000

3. Setup the Frontend (The Waiter)
Open a new terminal tab and run:

Bash
cd client
npm install
npm run dev
The app will launch on http://localhost:5173

📂 Project Structure
Plaintext
cafe-minimalist/
├── client/              # React Frontend
│   ├── src/
│   │   ├── components/  # MenuCard.jsx, Home.jsx
│   │   ├── App.jsx      # Main Logic
│   │   └── main.jsx     # Entry Point
│   └── public/          # Static Assets
│
├── server/              # Node.js Backend
│   ├── index.js         # Express Server Logic
│   └── menu.json        # Database (JSON format)
│
└── README.md            # Documentation
🔮 Future Improvements
Add a "Cart" functionality to allow ordering.

Implement a MongoDB database for persistent storage.

Add an Admin Dashboard to update prices dynamically.

