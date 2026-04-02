import { useStore } from './store';
import { useShallow } from 'zustand/react/shallow';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(useShallow(selector));

    const handleSubmit = async () => {
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            const result = await response.json();

            if (result.error) {
                alert(`Error: ${result.error}`);
            } else {
                alert(
                    `Pipeline Analysis Results:\n\n` +
                    `• Total Nodes: ${result.num_nodes}\n` +
                    `• Total Edges: ${result.num_edges}\n` +
                    `• Is DAG: ${result.is_dag ? 'Yes' : 'No'}`
                );
            }
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            alert('Failed to connect to the backend server. Make sure the FastAPI server is running on localhost:8000.');
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <button
                type="button"
                onClick={handleSubmit}
                style={{
                    padding: '10px 24px',
                    backgroundColor: '#6366f1',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: '0 4px 6px -1px rgba(99, 102, 241, 0.4)',
                    transition: 'transform 0.1s, background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#4f46e5'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#6366f1'}
                onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
                onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
            >
                Submit Pipeline
            </button>
        </div>
    );
}
