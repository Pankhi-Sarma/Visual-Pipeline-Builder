import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useState } from 'react';

export const DBNode = ({ id, data }) => {
    const [query, setQuery] = useState(data?.query || 'SELECT * FROM table');

    return (
        <BaseNode id={id} label="Database" type="input">
            <div className="node-input-group">
                <label className="node-label-small">
                    SQL Query
                    <textarea className="node-textarea" value={query} onChange={(e) => setQuery(e.target.value)} />
                </label>
            </div>
            <Handle type="source" position={Position.Right} id={`${id}-db-out`} />
        </BaseNode>
    );
}
