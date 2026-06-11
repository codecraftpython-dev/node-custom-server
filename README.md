# Simple Node.js Custom Web Server & API 🚀

A lightweight, native Node.js web server built completely from scratch **without** using any external frameworks like Express. This project demonstrates how Node.js handles routing, reads files from the local hard drive, and generates live system data through a custom JSON API.

---

## 📂 Project Structure

```text
node-demo/
├── index.html   # The frontend user interface (HTML/CSS)
├── server.js    # The backend web server logic (Node.js)
└── README.md    # Documentation (This file)

```

---

## ⚡ Features

* **Static File Serving:** Instantly loads and reads the `index.html` file using the native `fs` (File System) module.
* **Live System API:** A custom `/api/status` endpoint that calculates server uptime, tracks live RAM memory allocation, and prints local timestamps.
* **Custom 404 Route:** Safely catches invalid URLs and prevents browser hanging with a clean "Page Not Found" message.

---

## 🛠️ How to Run the Project Locally

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your computer.

### Step-by-Step Setup

1. **Navigate to your project directory:**
Open your Terminal or Command Prompt and type:
```bash
cd D:\node-demo

```


2. **Start the server:**
Run the backend script using Node.js:
```bash
node server.js

```


3. **Open it in your browser:**
Once the terminal prints `⚡ Advance Server running...`, visit the following URLs:
* **Main Interface:** [http://localhost:5000/](https://www.google.com/search?q=http://localhost:5000/)
* **Live System Specs API:** [http://localhost:5000/api/status](https://www.google.com/search?q=http://localhost:5000/api/status)


4. **Stop the server:**
To close the shop and stop the server, press `Ctrl + C` inside your terminal window.

---

## ⚙️ How It Works (Behind the Scenes)

* **`http` module:** Opens up Port `5000` and acts like a traffic cop, watching for incoming clicks or page refreshes.
* **`fs` & `path` modules:** Safely maps your computer's hard drive to fetch the frontend layout files.
* **`process` object:** Directly interrogates your operating system's internal task manager to extract live performance benchmarks.

---

## 🛠️ Debugging & Hotfixes Applied

### The Timezone Fix (UTC vs Local Time)

By default, Node.js generates timestamps in **UTC / Zulu Time (`Z`)**. During testing, we discovered that the API time did not match the machine's local clock.

* **The Issue:** `new Date()` returned standardized global time.
* **The Fix:** Updated the data structure to use `new Date().toLocaleString()`. This dynamically reads the host machine's region settings, shifting the output to Indian Standard Time (IST) or your local equivalent automatically.

---

## 📈 Future Enhancements & Next Steps

If you want to continue growing this project, here are the industry-standard upgrades to try next:

1. **Implement Express.js:** Transition from raw `http` rules to Express middleware to make routing cleaner and shorter.
2. **Environment Variables (`.env`):** Move the hardcoded `PORT = 5000` into a secure environment file so it isn't exposed on GitHub.
3. **Add CSS Files:** Instead of embedding style tags inside `index.html`, update the server to process and stream independent `.css` and `.js` asset files.
