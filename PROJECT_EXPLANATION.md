# 🚀 VectorShift Pipeline Builder: The Ultimate Beginner's Master Guide

Welcome! If you have zero programming knowledge, you are in the perfect place. This document will explain ***absolutely everything*** about this project: what it does, the technologies behind it, how all the files work together, and the step-by-step journey of what happens when you click a button.

By the time you finish reading this, you will understand how modern software is built!

---

## 🌟 1. The Big Picture: What is this Project?

This project is a **"Node-Based Visual Programming Tool"**. 

Imagine you are building a factory assembly line. Instead of writing complex computer code to tell machines what to do, you simply drag and drop visual boxes (called **Nodes**) onto a screen. 
- One node might say "Take Text Input." 
- Another node might say "Translate to Spanish" (using AI). 
- A third node might just show the final "Output."

You connect these boxes with digital wires (called **Edges**). Once the pipes are connected, data flows from the start, through the pipes, and out to the end. That is a **Pipeline**.

Your project has two main goals:
1. Provide a beautiful screen where users can build these pipelines easily.
2. Send the pipeline to a "Brain" (server) to mathematically check if the pipeline is valid and doesn't contain errors (like infinite loops).

---

## 🛠️ 2. The Tech Stack: What tools are we using?

This project is split into two completely separate pieces of software that talk to each other over the internet.

### A. The Frontend (The Visual Interface)
This is what the user actually sees, clicks, and drags. It's written in **JavaScript** using a framework called **React**.
* **React:** A tool created by Facebook that makes it very easy to build interactive websites. It updates what you see on the screen instantly without needing to refresh the page.
* **React Flow:** A special plugin for React that does all the heavy lifting of drawing the grid, the boxes, and the curved wires between the boxes.
* **Zustand:** A "State Management" tool. Think of this as the app's short-term memory. It remembers exactly where you dragged a box so it stays there.

### B. The Backend (The Brain / Server)
This is the invisible calculator running in the background. It is written in **Python**.
* **FastAPI:** A modern, super-fast framework used to build APIs (Application Programming Interfaces). An API is basically a digital waiter. Your frontend (the customer) gives an order (the pipeline data) to the API (the waiter). The waiter takes it to the kitchen (Python code), cooks up an answer, and brings the result back to the customer.

---

## 📁 3. File-by-File Deep Dive: How the Frontend works

If you look in the `frontend/src` folder, you will see several files. Here is exactly what each one does:

### 🏠 The Core App
* **`index.js`**: The absolute starting point. It gets the very first piece of React code and injects it into a blank HTML webpage.
* **`App.js`**: The main container. It stacks three main components on top of each other: the `PipelineToolbar` (top), the `PipelineUI` (middle), and the `SubmitButton` (bottom).

### 🧠 The Memory & UI
* **`store.js` (The Memory Bank):** Because you can drag nodes around, the app needs to remember their exact X and Y coordinates on the screen. `store.js` holds two very important lists:
  1. **Nodes list:** Every box on the screen and its data.
  2. **Edges list:** Every wire connecting two boxes.
* **`ui.js` (The Canvas):** This is the massive interactive grid where you drop things. It listens for your mouse movements. When you drop a node from the toolbar onto the canvas, `ui.js` instantly tells `store.js`, *"Hey, write down that a new block was placed at coordinate X/Y!"*

### 🛠️ The Nodes (The Lego Blocks)
* **`toolbar.js`:** The menu at the very top. It holds physical buttons for each type of Node (Text, LLM, API, Database, etc.) that you can pick up.
* **`nodes/BaseNode.js` & `nodes/BaseNode.css`:** Imagine you are building 10 different types of cars. Instead of designing a steering wheel 10 times, you design it once and share it. `BaseNode` is a shared blueprint. It dictates that *every* node should look like a sleek white box with a nice shadow, rounded corners, and a standardized header.
* **`nodes/textNode.js` (The Magic Box):** This is a specialized node you built! When a user types text into it, it automatically mathematically resizes itself so the text never gets cut off. Better yet, if you type a double-bracket code like `{{ username }}`, the code magically creates a brand new connection point (a purple dot called a Handle) right on the side of the box!
* **The other nodes** (`apiNode.js`, `dbNode.js`): These are other specialized blocks that all inherit their looks from the `BaseNode`.

### 🚀 The Transmitter
* **`submit.js`:** This is the big button at the bottom. When you click it, it packages all the `Nodes` and `Edges` sitting in the memory bank into a tidy text format called **JSON**. It then shouts this data across the internet to `localhost:8000/pipelines/parse` (which is where your Python server lives).

---

## 🐍 4. File-by-File Deep Dive: How the Backend works

If you look in the `backend/` folder, you will see the Python brain.

### 🧠 `main.py`
This is the only file, but it does three massive things:

1. **CORS Middleware (The Bouncer):** Normally, web browsers block websites on port 3000 (React) from talking to servers on port 8000 (Python) for security reasons. This block of code basically tells the browser, *"It's okay, we are on the same team, let the data pass through!"*
2. **The API Endpoint (`@app.post('/pipelines/parse')`):** This is the "waiter" we talked about earlier. It sits and waits for `submit.js` to send it the JSON package. When it arrives, it opens the package, counts exactly how many nodes exist, and counts how many wires (edges) exist.
3. **The Math Engine (`is_dag` function):** This is the hardest concept, but we will make it simple.
   * **What is a DAG?** It stands for **Directed Acyclic Graph**. 
   * **Directed:** The wires have arrows. Traffic flows one way.
   * **Acyclic:** "A-" means *no*, and "cyclic" means *cycles*. So, it means **no cycles/loops**.
   * **Graph:** A fancy math word for boxes connected by wires.
   * **Why do we care?** If Node A tells Node B to run, and Node B tells Node A to run... it will create an infinite loop that crashes computer systems. The `is_dag` function uses a famous computer science algorithm called **Depth First Search (DFS)** to trace every single wire with its finger. If its finger ever touches the same box twice during a single path, it screams *"Error! We have an infinite loop! This is NOT a DAG!"*

---

## 🔄 5. The Complete A-to-Z Workflow

Let's trace exactly what happens when you use the app from start to finish:

1. **You Start the Engines:** 
   - You run `npm start` in the frontend folder. This boots up React on your browser.
   - You run `uvicorn main:app` in the backend folder. This wakes up the Python server to listen for commands.
2. **You Build the Workflow:** You drag a "Text" node from the toolbar and place it on the screen. `ui.js` asks `store.js` to remember its location.
3. **You Add Variables:** You type `{{ email }}` into the Text node. React instantly reads your typing, dynamically stretches the box wider, and creates a purple connection point on the left side.
4. **You Wire it Up:** You drag a wire from the Text node to an "LLM" node. `store.js` saves an "Edge" in its memory bank linking Box 1 to Box 2.
5. **You Click Submit:** `submit.js` wakes up. It asks `store.js` for the exact coordinates and details of all boxes and wires. It packages them up and fires them to `http://localhost:8000/pipelines/parse` using an HTTP POST request.
6. **The Backend Computes:** The Python server grabs it. It counts 2 nodes and 1 wire. It runs its algorithm, decides there are no infinite loops, and replies with: `{ "num_nodes": 2, "num_edges": 1, "is_dag": true }`.
7. **The Final Result:** Back on the frontend, `submit.js` receives that message. It tells your browser to pop open an `alert()` window showing those exact numbers to you!

And that is it! You have successfully built a full-stack, state-managed, visual-programming web application!
