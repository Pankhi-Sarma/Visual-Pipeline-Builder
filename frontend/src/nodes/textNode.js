import { useState, useRef, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
import { useShallow } from 'zustand/react/shallow';

const selector = (state) => ({
  updateNodeField: state.updateNodeField,
});

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textAreaRef = useRef(null);
  const { updateNodeField } = useStore(useShallow(selector));

  // Extract and update variables on text change
  useEffect(() => {
    // Matches valid JS variable names inside {{ }}
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const initialVariables = [...new Set(Array.from(currText.matchAll(regex)).map(m => m[1]))];
    setVariables(initialVariables);
  }, [currText]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setCurrText(newText);
    updateNodeField(id, 'text', newText);
  };

  // Auto-resize textarea width and height
  useEffect(() => {
    if (textAreaRef.current) {
      // Reset height and width to auto to shrink if text was removed
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.width = 'auto';

      // Calculate new dimensions
      textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;

      // Ensure we don't shrink below a reasonable default or grow infinitely without wrapping
      const lines = currText.split('\n');
      const maxLineLength = Math.max(...lines.map(line => line.length));
      // Base width on character count (approx 8px per char) plus padding
      const newWidth = Math.max(200, maxLineLength * 8 + 40);
      textAreaRef.current.style.width = `${newWidth}px`;
    }
  }, [currText]);
  return (
    <BaseNode id={id} label="Text" type="text">
      {variables.length === 0 ? (
        <Handle type="target" position={Position.Left} id={`${id}-system`} />
      ) : (
        variables.map((variable, index) => (
          <Handle
            key={`${id}-${variable}`}
            type="target"
            position={Position.Left}
            id={`${id}-${variable}`}
            style={{
              top: `${(index + 1) * (100 / (variables.length + 1))}%`,
              background: '#6366f1'
            }}
          />
        ))
      )}

      <div className="node-input-group">
        <label className="node-label-small">
          Text
          <textarea
            ref={textAreaRef}
            className="node-textarea"
            value={currText}
            onChange={handleTextChange}
          />
        </label>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </BaseNode>
  );
}
