from fastapi import FastAPI, Form, Request
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict
import json

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, specify the actual frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def is_dag(nodes: List[Dict], edges: List[Dict]) -> bool:
    graph = {node['id']: [] for node in nodes}

    # build graph
    for edge in edges:
        source = edge['source']
        target = edge['target']
        if source in graph:
            graph[source].append(target)

    visited = set()
    rec_stack = set()

    def dfs(node):
        if node in rec_stack:
            return False  # cycle found

        if node in visited:
            return True

        rec_stack.add(node)

        for neighbor in graph.get(node, []):
            if not dfs(neighbor):
                return False

        rec_stack.remove(node)
        visited.add(node)
        return True

    # IMPORTANT: check all nodes
    for node in graph:
        if not dfs(node):
            return False

    return True

@app.post('/pipelines/parse')
async def parse_pipeline(request: Request):
    try:
        data = await request.json()
        nodes = data.get('nodes', [])
        edges = data.get('edges', [])
        
        num_nodes = len(nodes)
        num_edges = len(edges)
        
        dag_status = is_dag(nodes, edges)
        
        return {
            'num_nodes': num_nodes,
            'num_edges': num_edges,
            'is_dag': dag_status
        }
    except Exception as e:
        return {'error': str(e)}
