'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { EndNodeData } from '@/shared/types/workflow';

function EndNode({ data, selected }: NodeProps<EndNodeData>) {
  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg border-2 min-w-[150px] ${
        selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-red-400 bg-white hover:border-red-500'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="font-semibold text-sm text-gray-800">End</div>
      </div>
      {data.endMessage && (
        <div className="text-xs text-gray-600 mt-1">{data.endMessage}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
    </div>
  );
}

export default memo(EndNode);

