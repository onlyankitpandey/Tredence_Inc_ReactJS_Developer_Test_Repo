'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { ApprovalNodeData } from '@/shared/types/workflow';

function ApprovalNode({ data, selected }: NodeProps<ApprovalNodeData>) {
  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg border-2 min-w-[180px] ${
        selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-yellow-400 bg-white hover:border-yellow-500'
      }`}
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="font-semibold text-sm text-gray-800">{data.title || 'Approval'}</div>
      </div>
      <div className="text-xs text-gray-600">Role: {data.approverRole}</div>
      {data.autoApproveThreshold > 0 && (
        <div className="text-xs text-gray-500">Threshold: {data.autoApproveThreshold}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
}

export default memo(ApprovalNode);

