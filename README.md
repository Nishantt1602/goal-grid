# 🎯 Goal Grid – Visual Progress Tracker

A minimalist **ReactJS productivity app** that turns your goals into an interactive 6×6 grid — each tile representing a goal you can update, rename, and complete with smooth animations and persistent tracking.

---

## 🧩 Features

- ✅ **6×6 Goal Grid:** Each tile represents a goal and cycles through three states:
  - 🩶 *Incomplete* (Gray)
  - 💛 *In Progress* (Yellow)
  - 💚 *Complete* (Green)

- ✏️ **Rename Goals:** Click on a goal’s label to rename it instantly.  
- 📊 **Live Progress Tracker:** A progress bar at the top updates dynamically as you complete goals.  
- 💾 **Persistent Storage:** All goal names and states are saved in **localStorage** — your progress stays even after refreshing.  
- 🔁 **Reset All Button:** Clear all goals and start fresh in one click.  
- 🌗 **Light/Dark Mode:** Toggle between light and dark themes effortlessly.  
- 💫 **Smooth Animations:** Built with **Framer Motion** for fluid tile transitions and hover effects.  
- 🎨 **Clean Responsive UI:** Designed with **TailwindCSS**, pastel gradients, rounded cards, and soft shadows.  
- ⚡ **No Backend Needed:** 100% frontend — works entirely in the browser.  

---

## 🛠️ Tech Stack

- **ReactJS (Vite)** — fast frontend framework  
- **TailwindCSS** — for styling and responsiveness  
- **Framer Motion** — for animations  
- **LocalStorage API** — for persistence  

---

## 🚀 How to Run Locally

```bash
# Clone this repository
git clone https://github.com/Nishantt1602/goal-grid.git

# Go into the project folder
cd goal-grid

# Install dependencies
npm install

# Run the app
npm run dev
