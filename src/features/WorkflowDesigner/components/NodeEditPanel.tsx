'use client';

import { Node, WorkflowNodeData } from '@/shared/types/workflow';
import { useConfirmation } from '@/shared/contexts/ConfirmationContext';
import StartNodeForm from './nodeForms/StartNodeForm';
import TaskNodeForm from './nodeForms/TaskNodeForm';
import ApprovalNodeForm from './nodeForms/ApprovalNodeForm';
import AutomatedStepNodeForm from './nodeForms/AutomatedStepNodeForm';
import EndNodeForm from './nodeForms/EndNodeForm';

interface NodeEditPanelProps {
  selectedNode: Node<WorkflowNodeData> | null;
  onUpdate: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  onDelete: (nodeId: string) => void;
}

export default function NodeEditPanel({ selectedNode, onUpdate, onDelete }: NodeEditPanelProps) {
  const { showConfirmation } = useConfirmation();

  if (!selectedNode) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 p-4 h-full flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p className="text-sm">Select a node to edit</p>
        </div>
      </div>
    );
  }

  const handleUpdate = (data: Partial<WorkflowNodeData>) => {
    onUpdate(selectedNode.id, data);
  };

  const handleDelete = () => {
    showConfirmation({
      title: 'Delete Node',
      message: 'Are you sure you want to delete this node?',
      confirmText: 'Delete',
      closeText: 'Close',
      onConfirm: () => {
        onDelete(selectedNode.id);
      },
    });
  };

  const renderForm = () => {
    switch (selectedNode.type) {
      case 'start':
        return <StartNodeForm nodeData={selectedNode.data} onUpdate={handleUpdate} />;
      case 'task':
        return <TaskNodeForm nodeData={selectedNode.data} onUpdate={handleUpdate} />;
      case 'approval':
        return <ApprovalNodeForm nodeData={selectedNode.data} onUpdate={handleUpdate} />;
      case 'automated':
        return <AutomatedStepNodeForm nodeData={selectedNode.data} onUpdate={handleUpdate} />;
      case 'end':
        return <EndNodeForm nodeData={selectedNode.data} onUpdate={handleUpdate} />;
      default:
        return <div>Unknown node type</div>;
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-4 h-full overflow-y-auto">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-800">Edit Node</h3>
          <button
            onClick={handleDelete}
            className="px-3 py-1 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded cursor-pointer"
          >
            Delete
          </button>
        </div>
        <div className="text-xs text-gray-500 mb-4">
          Type: <span className="font-medium">{selectedNode.type}</span>
        </div>
      </div>
      {renderForm()}
    </div>
  );
}

