'use client';

import { useState, useEffect } from 'react';
import { StartNodeData } from '@/shared/types/workflow';

interface StartNodeFormProps {
  nodeData: StartNodeData;
  onUpdate: (data: Partial<StartNodeData>) => void;
}

export default function StartNodeForm({ nodeData, onUpdate }: StartNodeFormProps) {
  const [title, setTitle] = useState(nodeData.title || '');
  const [metadata, setMetadata] = useState<Array<{ key: string; value: string }>>(() => {
    if (nodeData.metadata) {
      return Object.entries(nodeData.metadata).map(([key, value]) => ({ key, value }));
    }
    return [{ key: '', value: '' }];
  });

  useEffect(() => {
    setTitle(nodeData.title || '');
  }, [nodeData]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleMetadataChange = (index: number, field: 'key' | 'value', value: string) => {
    const newMetadata = [...metadata];
    newMetadata[index] = { ...newMetadata[index], [field]: value };
    setMetadata(newMetadata);

    const metadataObj: Record<string, string> = {};
    newMetadata.forEach((item) => {
      if (item.key && item.value) {
        metadataObj[item.key] = item.value;
      }
    });
    onUpdate({ metadata: metadataObj });
  };

  const addMetadataField = () => {
    setMetadata([...metadata, { key: '', value: '' }]);
  };

  const removeMetadataField = (index: number) => {
    const newMetadata = metadata.filter((_, i) => i !== index);
    setMetadata(newMetadata);
    const metadataObj: Record<string, string> = {};
    newMetadata.forEach((item) => {
      if (item.key && item.value) {
        metadataObj[item.key] = item.value;
      }
    });
    onUpdate({ metadata: metadataObj });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Start Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter start title"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">Metadata (Optional)</label>
          <button
            type="button"
            onClick={addMetadataField}
            className="text-xs text-blue-600 hover:text-blue-800 cursor-pointer"
          >
            + Add Field
          </button>
        </div>
        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
          {metadata.map((item, index) => (
            <div key={index} className="flex-col flex gap-2">
              <input
                type="text"
                value={item.key}
                onChange={(e) => handleMetadataChange(index, 'key', e.target.value)}
                placeholder="Key"
                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <input
                type="text"
                value={item.value}
                onChange={(e) => handleMetadataChange(index, 'value', e.target.value)}
                placeholder="Value"
                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => removeMetadataField(index)}
                className="px-2 text-red-600 bg-red-100 rounded-md hover:text-red-800 cursor-pointer"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

