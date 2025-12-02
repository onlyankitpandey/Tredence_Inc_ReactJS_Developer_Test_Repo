'use client';

import { useState, useCallback, useRef } from 'react';
import { Node } from 'reactflow';
import { useWorkflow } from '../hooks/useWorkflow';
import { WorkflowNodeData } from '@/shared/types/workflow';
import WorkflowCanvas from './WorkflowCanvas';
import NodePalette from './NodePalette';
import NodeEditPanel from './NodeEditPanel';
import WorkflowTestPanel from './WorkflowTestPanel';

export default function WorkflowDesigner() {
  const {
    nodes,
    edges,
    selectedNode,
    setSelectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNode,
    deleteNode,
    // autoConnectNodes,
    validateWorkflow,
    serializeWorkflow,
  } = useWorkflow();

  const [showTestPanel, setShowTestPanel] = useState(false);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  const handleNodeClick = useCallback(
    (event: React.MouseEvent, node: Node<WorkflowNodeData>) => {
      setSelectedNode(node);
    },
    [setSelectedNode]
  );

  const handlePaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type || !reactFlowWrapper.current) {
        return;
      }

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = {
        x: event.clientX - reactFlowBounds.left - 100,
        y: event.clientY - reactFlowBounds.top - 50,
      };

      addNode(type, position);
    },
    [addNode]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const handleUpdateNode = useCallback(
    (nodeId: string, data: Partial<WorkflowNodeData>) => {
      updateNode(nodeId, data);
    },
    [updateNode]
  );

  const handleDeleteNode = useCallback(
    (nodeId: string) => {
      deleteNode(nodeId);
    },
    [deleteNode]
  );

  const handleRunTest = useCallback(() => {
    setShowTestPanel(true);
  }, []);

  const handleExportJSON = useCallback(() => {
    const data = serializeWorkflow();
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `workflow-${data.id || Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [serializeWorkflow]);

  const validationResult = validateWorkflow();
  const workflowData = serializeWorkflow();

  return (
    <div className="flex h-screen bg-gray-100">
      <NodePalette onAddNode={addNode} />
      <div className="flex-1 flex flex-col" ref={reactFlowWrapper}>
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">HR Workflow Designer</h1>
          <div className="flex gap-2">
            {/* <button
              onClick={autoConnectNodes}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
            >
              Auto-Connect Nodes
            </button> */}
            <button
              onClick={handleRunTest}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer"
            >
              Test Workflow
            </button>
            <button
              onClick={handleExportJSON}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
            >
              Export JSON
            </button>
          </div>
        </div>
        <div className="flex-1 flex">
          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={handleNodeClick}
            onPaneClick={handlePaneClick}
            onDrop={onDrop}
            onDragOver={onDragOver}
          />
          <NodeEditPanel
            selectedNode={selectedNode}
            onUpdate={handleUpdateNode}
            onDelete={handleDeleteNode}
          />
        </div>
      </div>
      {showTestPanel && (
        <WorkflowTestPanel
          workflowData={workflowData}
          validationResult={validationResult}
          onClose={() => setShowTestPanel(false)}
        />
      )}
    </div>
  );
}

