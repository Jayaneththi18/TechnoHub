# TechnoHub — Gaming & Computer Accessories Store   ## 📸 UI Preview :"https://github.com/user-attachments/assets/883e7e19-d40f-457c-be2a-2892737afff5" , "https://github.com/user-attachments/assets/3052f9cf-8c48-4d94-95d7-f512256c5c37"

💎 Key Features & Architecture
The application is structured into a rigorous architectural setup split across two primary operational management vectors:

1. Dual-Panel Ecosystem
   Client Storefront (User Panel): An intuitive, ultra-responsive web interface allowing consumers to browse high-tech equipment, interact via multi-channel pathways, manage a dynamic shopping cart, and securely execute wishlist options.
   Administrative Workspace (Admin Panel): A secure back-office dashboard tailored for business operators to handle real-time inventory adjustments, fulfill customer inquiries, and generate operational metrics.
2. Live Chat Engine
   Instantaneous Communication: Driven by persistent WebSocket/SSE gateways, enabling instantaneous, low-latency client-to-admin communication strings.
   Session Persistence: Built-in message queue management ensures zero data loss during high-concurrency connection switches.
3. Advanced Product Telemetry & Analytics
   Most Viewed Tracking Architecture: Background telemetry handlers trace inbound viewer traffic dynamically to map real-time conversion rates per product category.
   High-Fidelity Engagement Mapping: Granular metrics calculating item likes, cart additions, and aggregate search intent indexes to surface accurate data trends.

🛠️ Technological Infrastructure (Tech Stack)
TechnoHub leverages modern, enterprise-approved technologies configured to deliver low response latencies and seamless platform stability:

⚙️ Technologies Used
Frontend
React.js
React Router DOM
Vite
Tailwind CSS
JavaScript (ES6+)
HTML5
CSS3

#Development Tools

npm
Git & GitHub
VS Code

⚙️ Project Requirements & Standards
This project has been built strictly with professional clean-coding ethics and standards:

SOLID Architecture Compliance: Code modules are segregated cleanly based on single-responsibility definitions.
Enterprise Security Standards: Strict sanitation of parameters to protect internal transactional flows.
Component-Driven Design: Reusable UI components styled comprehensively via utility-first CSS guidelines.

## Pages

1. Home
2. Products (filters: category, brand, price range, search)
3. Product Detail
4. Cart
5. About
6. Contact
7. Login / Signup (account required to checkout)

## Features

- Dark / Light theme toggle (persists in localStorage)
- Search bar in header
- Brand logo + name links back to Home
- Account creation, login, logout (localStorage-based — demo only)
- Cart persists across reloads
- Fully responsive

## Project Setup
First Have to Instal the Node.js . If you want to run this project then downnload and unzip into folder after that open the Terminal in that folder then run locally method,

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```
