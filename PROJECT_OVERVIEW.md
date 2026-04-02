# 📑 VectorShift Pipeline Builder: Comprehensive Overview

This document is the **all-in-one guide** for the VectorShift Technical Assessment. It covers everything from technical architecture to installation and usage steps.

---

## 🧐 1. WHAT is this?

This is a **Professional No-Code Pipeline Builder** designed to simplify the creation and analysis of complex computational workflows (like LLM pipelines). 

### Key Features:
*   **Draggable Canvas**: A flexible, zoomable grid for designing workflows.
*   **Custom Node Abstraction**: A single, robust `BaseNode` component that provides consistent styling and internal logic for all node types.
*   **9 Specialized Node Types**: Including Input, Output, LLM, Text, File, APINode, DBNode, Filter, and Logic.
*   **Dynamic Variable Handles**: The **Text Node** uses regex detection to generate input handles based on `{{variable_name}}` syntax.
*   **Backend DAG Verification**: A FastAPI server that performs cycle detection (DFS-based) to ensure the graph is **an acyclic graph**.

---

## 🛠️ 2. HOW to Run this Project

### **Prerequisites**
1.  **Node.js (v16+)**
2.  **Python (v3.8+)**

### **Step 1: Backend Setup**
Navigate to the `backend` folder:
```powershell
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
*The API will be available at `http://127.0.0.1:8000`.*

### **Step 2: Frontend Setup**
Navigate to the `frontend` folder:
```powershell
cd frontend
npm install
npm start
```
*The UI will automatically open at `http://localhost:3000`.*

### **Step 3: Verify Installation** (Important)
The project is optimized for **Zustand v5+**. You can verify your version by running this in the `frontend` folder:
```powershell
npm list zustand
```

---

## 🏗️ 3. HOW is it Built? (Architectural Details)

### **A. 🎨 Frontend Implementation**
The frontend is built with **React** and **React Flow v11**. 

*   **Atomic Component Design**: We centralized all styling (gradients, shadows, headers) in **`BaseNode.js`**. This abstraction reduces code duplication and makes node creation highly scalable—adding a 10th node type takes less than 30 lines of code.
*   **State Management**: We utilized **Zustand for lightweight global state** management. This ensures that node connections and field updates are synchronized instantly across the application and sent correctly to the backend.
*   **Dynamic Variable Detection (Optimized)**: 
    *   Variables are parsed on input change using regex (`{{variable}}`).
    *   Extracted variables are stored in component state.
    *   Handles are generated from this state.
    *   **This avoids recomputation during render** and keeps updates high-performance.

### **B. ⚙️ Backend Implementation**
The backend is a **FastAPI** application designed for speed and reliability.

*   **Algorithm (DFS)**: To satisfy the DAG requirement, we implemented a **Depth-First Search (DFS)** algorithm. It tracks the recursion stack to detect back-edges (cycles), which is the most reliable way to verify an acyclic graph.
*   **Pydantic Modeling**: Every request is strictly validated via Pydantic schemas, ensuring the frontend and backend strictly agree on the data format.

---

## ✅ 4. Pipeline Validation Examples

The system has been verified with several real-world scenarios:

### **Pipeline 1: Sequential Process**
`Input` → `Text` → `Output`  
**Result:**
*   `num_nodes`: 3, `num_edges`: 2
*   `is_dag`: **true**

### **Pipeline 2: Circular Dependency**
`A` → `B` → `C` → `A`  
**Result:**
*   `num_nodes`: 3, `num_edges`: 3
*   `is_dag`: **false**

---

## 🌟 5. WHY this approach?

### **1. Product-Ready Aesthetics**
We implemented a deliberate design system rather than using arbitrary values:
*   **Consistent Spacing System**: Based on a standardized 8px grid.
*   **Uniform Node Dimensions**: Ensuring layout consistency across the canvas.
*   **Standardized Handle Alignment**: Uniform left (input) and right (output) positioning for better readability.
*   **Interactive Feedback**: Hover and focus states are implemented for better UX.

### **2. Robustness & Edge-Case Handling**
The application is designed to handle common pipeline errors:
*   **De-duplication**: Duplicate variables in the Text Node (e.g., typing `{{name}}` twice) are automatically deduplicated into a single handle.
*   **Variable Validation**: Invalid variable names are ignored, and only valid syntax is parsed.
*   **Empty Pipelines**: Empty or disconnected graphs correctly return as a valid DAG with 0 nodes/edges.

---

## � 6. Troubleshooting

- **White Screen?**: Ensure `npm list zustand` shows v5+. If not, run `npm install zustand@latest`.
- **Backend Error?**: Verify no other server is running on port 8000.
- **Node Drag/Drop fails?**: Make sure both the frontend and backend are running simultaneously.

---
*Created as part of the VectorShift Technical Assessment.*
