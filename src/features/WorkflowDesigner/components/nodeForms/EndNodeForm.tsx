'use client';

import { useState, useEffect } from 'react';
import { EndNodeData } from '@/shared/types/workflow';

interface EndNodeFormProps {
  nodeData: EndNodeData;
  onUpdate: (data: Partial<EndNodeData>) => void;
}

export default function EndNodeForm({ nodeData, onUpdate }: EndNodeFormProps) {
  const [endMessage, setEndMessage] = useState(nodeData.endMessage || '');
  const [summaryFlag, setSummaryFlag] = useState(nodeData.summaryFlag || false);

  useEffect(() => {
    setEndMessage(nodeData.endMessage || '');
    setSummaryFlag(nodeData.summaryFlag || false);
  }, [nodeData]);

  const handleEndMessageChange = (value: string) => {
    setEndMessage(value);
    onUpdate({ endMessage: value });
  };

  const handleSummaryFlagChange = (value: boolean) => {
    setSummaryFlag(value);
    onUpdate({ summaryFlag: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">End Message</label>
        <textarea
          value={endMessage}
          onChange={(e) => handleEndMessageChange(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter end message"
        />
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={summaryFlag}
            onChange={(e) => handleSummaryFlagChange(e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm font-medium text-gray-700">Summary Flag</span>
        </label>
        <p className="text-xs text-gray-500 mt-1">
          Enable to include summary in workflow completion
        </p>
      </div>
    </div>
  );
}

