'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { StartNodeData } from '@/shared/types/workflow';

function StartNode({ data, selected }: NodeProps<StartNodeData>) {
  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg border-2 min-w-[150px] ${
        selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-green-500 bg-white hover:border-green-600'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <div className="font-semibold text-sm text-gray-800">{data.title || 'Start'}</div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
}

export default memo(StartNode);

