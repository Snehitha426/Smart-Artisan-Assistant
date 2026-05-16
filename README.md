# 🎨 Smart Artisan Assistant

**Smart Artisan Assistant** is a full-stack, AI-powered web platform built to empower artisans, crafters, and small-scale manufacturers. It replaces messy notebooks and WhatsApp chats with a clean, digital system that tracks daily production, manages material inventory, records customer payments, and offers intelligent business guidance using Artificial Intelligence.

---

## ✨ Features

### 1. Dashboard
A centralized hub providing an at-a-glance overview of your business. It features visually appealing metrics, weekly production charts, earnings trends, and a payment status distribution donut chart. It also includes an AI Suggestion card for daily motivation and tips.

### 2. Production Tracking
Log exactly what you produce every day. 
- Track **Product Name**, **Quantity**, and **Materials Used**.
- Upload a **Photo** of your finished product for your digital portfolio.
- Add specific **Notes** about the crafting process.

### 3. Material Inventory Management
Never run out of crucial crafting supplies. Track your material name, cost, and supplier.
- **✅ In Stock**: You have sufficient quantities of the material (Quantity ≥ 5).
- **⚠️ Low Stock**: An automatic warning is triggered when the quantity of a material drops below 5. The system visually highlights these items in red, alerting you that it's time to restock before your production is halted.

### 4. Payment Tracking
Keep track of who owes you money and your total earnings.
- **✅ Paid**: The customer has paid the full amount.
- **⏳ Pending**: The customer has not paid yet. You can see your total pending balance on the dashboard.
- **🔶 Partially Paid**: The customer has made an advance or partial payment.

### 5. Smart Reports
Generate actionable insights to understand your business growth. Toggle between Weekly and Monthly views to see Bar charts of your production and Line charts of your financial growth.

### 6. AI Assistant (Powered by Groq)
The application integrates two powerful AI tools:
- **Chatbot (llama-3.3-70b)**: Ask questions about how to price your items, where to source cheap materials, or how to market your crafts on social media.
- **Image Analysis (llama-3.2-11b-vision)**: Upload a photo of your crafted product. The AI will analyze the image and provide a quality score, defect detection, and a suggested selling price based on the visual craftsmanship!

---

## 🛠️ Tech Stack

*   **Frontend**: React, Vite, Mantine UI, Recharts, Tabler Icons
*   **Backend**: Node.js, Express, Multer (for image uploads)
*   **Database**: MongoDB Atlas & Mongoose
*   **Authentication**: JSON Web Tokens (JWT) & Google OAuth
*   **AI Integration**: Groq Cloud API

---

## 🚀 How to Run the Application Locally

To run this application on your machine, you need to start both the **Backend API server** and the **Frontend Web server**.

### Step 1: Start the Backend Server
The backend handles the database connection, API routes, and image uploads.

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies (only needed the first time):
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
*(The backend will run on `http://localhost:5000`)*

### Step 2: Start the Frontend Server
The frontend provides the user interface you interact with in the browser.

1. Open a **new** terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies (only needed the first time):
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
*(The frontend will run on `http://localhost:3000`)*

### Step 3: Use the App
Open your web browser and go to:
👉 **[http://localhost:3000](http://localhost:3000)**

You can log in using your Google account or create a new account using the standard Email/Password Registration.

---

## 📂 Folder Structure

```text
smart-artisan-assistant/
├── backend/                  # Node.js + Express Backend
│   ├── config/               # Database config (MongoDB)
│   ├── controllers/          # Business logic for all routes
│   ├── middleware/           # Auth (JWT) & Upload (Multer) middleware
│   ├── models/               # Mongoose schemas
│   ├── routes/               # API endpoint definitions
│   ├── uploads/              # Local directory where uploaded images are saved
│   └── server.js             # Main backend entry point
│
└── frontend/                 # React + Vite Frontend
    ├── src/
    │   ├── components/       # Reusable UI components (Cards, Badges)
    │   ├── context/          # Global React Context (Auth)
    │   ├── layouts/          # Main Shell & Auth Wrappers
    │   ├── pages/            # Page-level components (Dashboard, Materials, AI, etc.)
    │   ├── services/         # Axios API calls mapping to the backend
    │   ├── theme.js          # Custom Mantine UI color scheme
    │   └── main.jsx          # React entry point
    └── vite.config.js        # Vite configuration & proxy settings
```
