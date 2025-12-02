'use client';

import { useCallback } from 'react';

interface NodePaletteProps {
  onAddNode: (type: string, position: { x: number; y: number }) => void;
}

const nodeTypes = [
  { type: 'start', label: 'Start', icon: '🟢', color: 'bg-green-100 border-green-400' },
  { type: 'task', label: 'Task', icon: '📋', color: 'bg-blue-100 border-blue-400' },
  { type: 'approval', label: 'Approval', icon: '✅', color: 'bg-yellow-100 border-yellow-400' },
  { type: 'automated', label: 'Automated', icon: '⚙️', color: 'bg-purple-100 border-purple-400' },
  { type: 'end', label: 'End', icon: '🔴', color: 'bg-red-100 border-red-400' },
];

export default function NodePalette({ onAddNode }: NodePaletteProps) {
  const handleDragStart = useCallback(
    (event: React.DragEvent, nodeType: string) => {
      event.dataTransfer.setData('application/reactflow', nodeType);
      event.dataTransfer.effectAllowed = 'move';
    },
    []
  );

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 h-full overflow-y-auto">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Node Palette</h2>
      <p className="text-xs text-gray-500 mb-4">
        Drag nodes onto the canvas to build your workflow
      </p>
      <div className="space-y-2">
        {nodeTypes.map((nodeType) => (
          <div
            key={nodeType.type}
            draggable
            onDragStart={(e) => handleDragStart(e, nodeType.type)}
            className={`p-3 border-2 rounded-lg cursor-move hover:shadow-md transition-shadow ${nodeType.color}`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">{nodeType.icon}</span>
              <span className="font-medium text-sm text-gray-800">{nodeType.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

