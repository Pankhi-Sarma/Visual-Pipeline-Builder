import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useState } from 'react';

export const FilterNode = ({ id, data }) => {
    const [condition, setCondition] = useState(data?.condition || 'value > 0');

    return (
        <BaseNode id={id} label="Filter" type="text">
            <Handle type="target" position={Position.Left} id={`${id}-filter-in`} />
            <div className="node-input-group">
                <label className="node-label-small">
                    Condition
                    <input type="text" className="node-input" value={condition} onChange={(e) => setCondition(e.target.value)} />
                </label>
            </div>
            <Handle type="source" position={Position.Right} id={`${id}-filter-out`} />
        </BaseNode>
    );
}
