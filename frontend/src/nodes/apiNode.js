import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useState } from 'react';

export const APINode = ({ id, data }) => {
    const [url, setUrl] = useState(data?.url || 'https://api.example.com');
    const [method, setMethod] = useState(data?.method || 'GET');

    return (
        <BaseNode id={id} label="API" type="llm">
            <Handle type="target" position={Position.Left} id={`${id}-in`} />
            <div className="node-input-group">
                <label className="node-label-small">
                    URL
                    <input type="text" className="node-input" value={url} onChange={(e) => setUrl(e.target.value)} />
                </label>
                <label className="node-label-small">
                    Method
                    <select className="node-select" value={method} onChange={(e) => setMethod(e.target.value)}>
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                    </select>
                </label>
            </div>
            <Handle type="source" position={Position.Right} id={`${id}-out`} />
        </BaseNode>
    );
}
