// API Configuration and Client

import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock API endpoints
export const api = {
  getAutomations: async () => {
    // In a real app, this would be: return apiClient.get('/automations');
    // For now, return mock data
    return {
      data: [
        {
          id: 'send_email',
          label: 'Send Email',
          params: ['to', 'subject', 'body'],
        },
        {
          id: 'generate_doc',
          label: 'Generate Document',
          params: ['template', 'recipient'],
        },
        {
          id: 'create_notification',
          label: 'Create Notification',
          params: ['userId', 'message'],
        },
        {
          id: 'update_status',
          label: 'Update Status',
          params: ['entityId', 'status'],
        },
        {
          id: 'assign_task',
          label: 'Assign Task',
          params: ['assigneeId', 'taskId'],
        },
      ],
    };
  },

  simulateWorkflow: async (workflow: any) => {
    // In a real app, this would be: return apiClient.post('/simulate', workflow);
    // Mock simulation
    return new Promise((resolve) => {
      setTimeout(() => {
        const steps = generateMockExecutionSteps(workflow);
        resolve({
          data: {
            workflowId: workflow.id || 'mock-workflow',
            status: 'success',
            steps,
            errors: [],
          },
        });
      }, 1000);
    });
  },
};

function generateMockExecutionSteps(workflow: any) {
  const steps: any[] = [];
  const nodes = workflow.nodes || [];
  const edges = workflow.edges || [];

  // Find start node
  const startNode = nodes.find((n: any) => n.type === 'start');
  if (!startNode) {
    return steps;
  }

  // Simple BFS traversal
  const visited = new Set<string>();
  const queue: any[] = [startNode];

  while (queue.length > 0) {
    const currentNode = queue.shift();
    if (visited.has(currentNode.id)) continue;
    visited.add(currentNode.id);

    steps.push({
      nodeId: currentNode.id,
      nodeType: currentNode.type,
      status: 'completed',
      message: `Executed ${currentNode.data?.title || currentNode.type} node`,
      timestamp: new Date().toISOString(),
    });

    // Find connected nodes
    const outgoingEdges = edges.filter((e: any) => e.source === currentNode.id);
    for (const edge of outgoingEdges) {
      const nextNode = nodes.find((n: any) => n.id === edge.target);
      if (nextNode && !visited.has(nextNode.id)) {
        queue.push(nextNode);
      }
    }
  }

  return steps;
}

