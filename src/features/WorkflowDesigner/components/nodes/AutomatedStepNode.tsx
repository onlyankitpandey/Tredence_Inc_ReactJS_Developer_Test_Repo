'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { AutomatedStepNodeData } from '@/shared/types/workflow';

function AutomatedStepNode({ data, selected }: NodeProps<AutomatedStepNodeData>) {
  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg border-2 min-w-[180px] ${
        selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-purple-400 bg-white hover:border-purple-500'
      }`}
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="w-3 h-3 rounded-full bg-purple-500"></div>
        <div className="font-semibold text-sm text-gray-800">
          {data.title || 'Automated Step'}
        </div>
      </div>
      {data.actionId && (
        <div className="text-xs text-gray-600">Action: {data.actionId}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
}

export default memo(AutomatedStepNode);

