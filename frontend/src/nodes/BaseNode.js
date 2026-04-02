import './BaseNode.css';

export const BaseNode = ({ id, label, children, minWidth = 200, minHeight = 80, type = 'default' }) => {
  return (
    <div className={`base-node ${type}-node`} style={{ minWidth }}>
      <div className="node-header">
        <span className="node-label">{label}</span>
      </div>
      <div className="node-content">
        {children}
      </div>
    </div>
  );
};
