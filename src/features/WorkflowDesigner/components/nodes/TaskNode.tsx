'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { TaskNodeData } from '@/shared/types/workflow';

function TaskNode({ data, selected }: NodeProps<TaskNodeData>) {
  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg border-2 min-w-[180px] ${
        selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-blue-400 bg-white hover:border-blue-500'
      }`}
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
        <div className="font-semibold text-sm text-gray-800">{data.title || 'Task'}</div>
      </div>
      {data.description && (
        <div className="text-xs text-gray-600 mb-1 line-clamp-2">{data.description}</div>
      )}
      {data.assignee && (
        <div className="text-xs text-gray-500">Assignee: {data.assignee}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
}

export default memo(TaskNode);

