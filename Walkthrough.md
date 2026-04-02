# 🚀 VectorShift Pipeline Builder

A professional, feature-rich **no-code pipeline builder** built with **React (React Flow)** and **FastAPI**. 

This project allows users to design complex workflows by dragging and dropping various node types, connecting them, and analyzing the pipeline's structure (including Directed Acyclic Graph - DAG check) via a robust backend.

---

## 🛠️ Prerequisites

Before you start, make sure you have the following installed on your machine:

1.  **Node.js (v16+)**: [Download Node.js](https://nodejs.org/)
2.  **Python (v3.8+)**: [Download Python](https://www.python.org/)
3.  **npm**: Usually bundled with Node.js.

---

## 🚀 Installation & Setup

Follow these steps to get the environment ready on your machine.

### 1. **Backend Setup**

First, set up the FastAPI server where the graph logic resides.

*   Open a terminal and navigate to the `backend` folder:
    ```powershell
    cd backend
    ```
*   Install the required Python dependencies:
    ```powershell
    pip install -r requirements.txt
    ```

### 2. **Frontend Setup**

Next, set up the React application.

*   Open another terminal and navigate to the `frontend` folder:
    ```powershell
    cd frontend
    ```
*   Install the JavaScript dependencies:
    ```powershell
    npm install
    ```

---

## 🔥 Running the Project

To use the application, you must run **both** the backend and the frontend simultaneously.

### 🏃 Step 1: Start the Backend
In the `backend` terminal:
```powershell

cd backend
uvicorn main:app --reload --port 8000
```
*The API will be available at `http://127.0.0.1:8000`.*

### 🏃 Step 2: Start the Frontend
In the `frontend` terminal:
```powershell

cd frontend
npm start
```
*The UI will automatically open at `http://localhost:3000`.*

---

## 🏗️ Features & How to Use

### 1. **Drag and Drop Nodes**
Drag any of the **9 custom nodes** from the professional toolbar at the top:
- **Input / Output Nodes**: To define your entry and exit points.
- **LLM Node**: A node representing Large Language Models.
- **Text Node**: Features **Dynamic Input Handles**. (Type `{{variable}}` inside the text area to see extra input points appear instantly!)
- **New Feature Nodes**: **File, API, Database, Filter, and Logic** nodes are all fully implemented with distinct premium styling.

### 2. **Connecting Nodes**
- **Click and drag** from one node's source handle (right side) to another node's target handle (left side).
- Connections are **smooth animated curves** for a premium feel.

### 3. **Pipeline Analysis**
- Click the **Submit Pipeline** button centered at the bottom.
- The system will send your current graph to the backend for analysis.
- You will receive a summary showing:
    - ✅ **Total Nodes** on the canvas.
    - ✅ **Total Edges** connecting them.
    - ✅ **DAG Check**: It verifies if your pipeline is a *Directed Acyclic Graph* (no circular loops).

---

## ✨ Design & Tech Stack

- **Frontend**: React + React Flow + Zustand (State Management).
- **Backend**: FastAPI + Pydantic.
- **Styling**: Modern, responsive CSS with Inter typography, vibrant gradients, and depth effects.

---

## 🔧 Troubleshooting

If you encounter any issues with states or hooks (like the **Maximum update depth** error), ensure you have the correct versions of the libraries:

### **Check Dependency Versions**
In the `frontend` folder, run:
```powershell
npm list zustand
```
*The project is optimized for **Zustand v5+**. If you see a version lower than that, you might need to update.*

### **Common Issues**
- **Syntax Errors**: Make sure you have **Node 16+** installed.
- **Port 8000 in use**: If the backend fails to start, make sure no other server is running on port 8000.
- **Port 3000 in use**: React will ask to use another port if 3000 is taken. Just click **Yes**.
