import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LogicNode = ({ id, data }) => {
    return (
        <BaseNode id={id} label="Logic" type="llm">
            <Handle type="target" position={Position.Left} id={`${id}-logic-in`} />
            <div className="node-text">
                <span>Conditional Branching (If/Else)</span>
            </div>
            <Handle type="source" position={Position.Right} id={`${id}-true`} style={{ top: '30%', background: '#22c55e' }} />
            <Handle type="source" position={Position.Right} id={`${id}-false`} style={{ top: '70%', background: '#ef4444' }} />
        </BaseNode>
    );
}
