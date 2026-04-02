## Visual Pipeline Builder

This is a node-based visual pipeline builder. It lets you drag and drop different nodes to build a pipeline, and then sends that pipeline to the backend to check if it forms a Directed Acyclic Graph (DAG).

## Overview of Changes

- **Node Abstraction:** Created a `BaseNode` component to make it easy to style and create new nodes without duplicating boilerplate code.
- **New Nodes:** Added 5 new custom nodes (File, API, Database, Filter, and Logic) using the `BaseNode` abstraction.
- **Text Node Improvements:** 
  - The Text Node automatically resizes its width and height based on the text you type into it.
  - If you type a valid JavaScript variable name inside double curly brackets, like `{{ variable }}`, the node dynamically creates a new connection handle on the left side for that specific variable.
- **Backend Integration:** The Python backend calculates the total number of nodes and edges, and runs a Depth-First Search (DFS) algorithm to correctly detect cycles and determine if the pipeline is a valid DAG.
- **Styling:** Applied a clean and unified design system to all the node components to make the UI look more modern.

## How to Run

You will need to start the backend API and the frontend client in two separate terminal windows.

### 1. Backend Setup
Open a terminal, navigate into the `backend` folder, and start the Python server:

```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload --port 8000
```

### 2. Frontend Setup
Open a second terminal, navigate into the `frontend` folder, install the packages, and run the React app:

```bash
cd frontend
npm install
npm start
```

The application should automatically open in your browser at `http://localhost:3000`. Click "Submit Pipeline" when you are done building your nodes to see the backend DAG analysis.
