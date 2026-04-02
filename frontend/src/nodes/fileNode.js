import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useState } from 'react';

export const FileNode = ({ id, data }) => {
    const [file, setFile] = useState(data?.file || '');

    return (
        <BaseNode id={id} label="File" type="input">
            <div className="node-input-group">
                <label className="node-label-small">
                    File Path
                    <input
                        type="text"
                        className="node-input"
                        value={file}
                        onChange={(e) => setFile(e.target.value)}
                    />
                </label>
            </div>
            <Handle
                type="source"
                position={Position.Right}
                id={`${id}-file`}
            />
        </BaseNode>
    );
}
