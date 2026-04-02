import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='file' label='File' />
                <DraggableNode type='api' label='API' />
                <DraggableNode type='db' label='Database' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='logic' label='Logic' />
            </div>
        </div>
    );
};
