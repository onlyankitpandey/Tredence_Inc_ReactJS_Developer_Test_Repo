'use client';

import { useState, useCallback } from 'react';
import {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow';
import { WorkflowNodeData, WorkflowValidationResult } from '@/shared/types/workflow';

export function useWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<Node<WorkflowNodeData> | null>(null);

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            type: 'smoothstep',
            markerEnd: { type: MarkerType.ArrowClosed },
            animated: true,
          },
          eds
        )
      );
    },
    [setEdges]
  );

  const addNode = useCallback(
    (type: string, position: { x: number; y: number }) => {
      const id = `${type}-${Date.now()}`;
      const newNode: Node<WorkflowNodeData> = {
        id,
        type,
        position,
        data: createDefaultNodeData(type, id),
      };

      setNodes((nds) => {
        const updatedNodes = [...nds, newNode];
        
        // Auto-connect to the nearest node above that has a source handle (can output)
        // Skip if this is a start node (start nodes don't have inputs)
        if (type !== 'start' && nds.length > 0) {
          // Find nodes that can be sources (not 'end' type) and are above the new node
          const sourceNodes = nds.filter((node) => node.type !== 'end');
          
          if (sourceNodes.length > 0) {
            // Find the closest node above (smaller Y) or the most recent one
            const targetSourceNode = sourceNodes
              .map((node) => ({
                node,
                distance: Math.sqrt(
                  Math.pow(node.position.x - position.x, 2) +
                  Math.pow(node.position.y - position.y, 2)
                ),
                yDiff: position.y - node.position.y, // Positive if new node is below
              }))
              .filter((item) => item.yDiff > 0) // Only nodes above the new node
              .sort((a, b) => {
                // Prefer nodes directly above (smaller distance)
                if (Math.abs(a.distance - b.distance) > 100) {
                  return a.distance - b.distance;
                }
                // If similar distance, prefer higher nodes (smaller Y)
                return a.node.position.y - b.node.position.y;
              })[0]?.node || sourceNodes[sourceNodes.length - 1]; // Fallback to last node

            if (targetSourceNode) {
              // Create edge automatically
              const edgeId = `${targetSourceNode.id}-${id}`;
              setEdges((eds) => {
                // Check if edge already exists
                const edgeExists = eds.some(
                  (edge) => edge.source === targetSourceNode.id && edge.target === id
                );
                if (edgeExists) {
                  return eds;
                }
                return addEdge(
                  {
                    id: edgeId,
                    source: targetSourceNode.id,
                    target: id,
                    type: 'smoothstep',
                    markerEnd: { type: MarkerType.ArrowClosed },
                    animated: true,
                  },
                  eds
                );
              });
            }
          }
        }

        return updatedNodes;
      });
      return newNode;
    },
    [setNodes, setEdges]
  );

  const updateNode = useCallback(
    (nodeId: string, data: Partial<WorkflowNodeData>) => {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, ...data } as WorkflowNodeData }
            : node
        )
      );
    },
    [setNodes]
  );

  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((node) => node.id !== nodeId));
      setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
      if (selectedNode?.id === nodeId) {
        setSelectedNode(null);
      }
    },
    [setNodes, setEdges, selectedNode]
  );

  const deleteEdge = useCallback(
    (edgeId: string) => {
      setEdges((eds) => eds.filter((edge) => edge.id !== edgeId));
    },
    [setEdges]
  );

  const validateWorkflow = useCallback((): WorkflowValidationResult => {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check for start node
    const startNodes = nodes.filter((n) => n.type === 'start');
    if (startNodes.length === 0) {
      errors.push('Workflow must have at least one Start node');
    } else if (startNodes.length > 1) {
      warnings.push('Multiple Start nodes detected');
    }

    // Check for end node
    const endNodes = nodes.filter((n) => n.type === 'end');
    if (endNodes.length === 0) {
      warnings.push('Workflow has no End node');
    }

    // Check for isolated nodes
    const connectedNodeIds = new Set<string>();
    edges.forEach((edge) => {
      connectedNodeIds.add(edge.source);
      connectedNodeIds.add(edge.target);
    });

    nodes.forEach((node) => {
      if (!connectedNodeIds.has(node.id) && node.type !== 'start' && node.type !== 'end') {
        warnings.push(`Node "${node.data.label || node.id}" is not connected`);
      }
    });

    // Check for cycles (simple check - nodes with self-loops or back edges)
    const hasCycle = edges.some((edge) => edge.source === edge.target);
    if (hasCycle) {
      warnings.push('Workflow contains cycles');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }, [nodes, edges]);

  const autoConnectNodes = useCallback(() => {
    // Sort nodes by Y position (top to bottom) to create sequential flow
    const sortedNodes = [...nodes].sort((a, b) => {
      // First sort by Y position
      if (Math.abs(a.position.y - b.position.y) > 50) {
        return a.position.y - b.position.y;
      }
      // If Y is similar, sort by X position (left to right)
      return a.position.x - b.position.x;
    });

    const newEdges: Edge[] = [];
    const existingEdgeKeys = new Set(
      edges.map((edge) => `${edge.source}-${edge.target}`)
    );

    // Connect nodes sequentially
    for (let i = 0; i < sortedNodes.length - 1; i++) {
      const sourceNode = sortedNodes[i];
      const targetNode = sortedNodes[i + 1];

      // Skip if source is 'end' type (can't output)
      if (sourceNode.type === 'end') {
        continue;
      }

      // Skip if target is 'start' type (can't receive from another node)
      if (targetNode.type === 'start') {
        continue;
      }

      const edgeKey = `${sourceNode.id}-${targetNode.id}`;
      if (!existingEdgeKeys.has(edgeKey)) {
        newEdges.push({
          id: edgeKey,
          source: sourceNode.id,
          target: targetNode.id,
          type: 'smoothstep',
          markerEnd: { type: MarkerType.ArrowClosed },
          animated: true,
        });
      }
    }

    if (newEdges.length > 0) {
      setEdges((eds) => [...eds, ...newEdges]);
    }
  }, [nodes, edges, setEdges]);

  const serializeWorkflow = useCallback(() => {
    return {
      id: `workflow-${Date.now()}`,
      nodes: nodes.map((node) => ({
        id: node.id,
        type: node.type,
        position: node.position,
        data: node.data,
      })),
      edges: edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type,
      })),
    };
  }, [nodes, edges]);

  return {
    nodes,
    edges,
    selectedNode,
    setSelectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNode,
    deleteNode,
    deleteEdge,
    autoConnectNodes,
    validateWorkflow,
    serializeWorkflow,
  };
}

function createDefaultNodeData(type: string, id: string): WorkflowNodeData {
  switch (type) {
    case 'start':
      return {
        id,
        type: 'start',
        label: 'Start',
        title: 'Start',
      };
    case 'task':
      return {
        id,
        type: 'task',
        label: 'Task',
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: '',
      };
    case 'approval':
      return {
        id,
        type: 'approval',
        label: 'Approval',
        title: 'Approval Required',
        approverRole: 'Manager',
        autoApproveThreshold: 0,
      };
    case 'automated':
      return {
        id,
        type: 'automated',
        label: 'Automated Step',
        title: 'Automated Action',
        actionId: '',
        actionParams: {},
      };
    case 'end':
      return {
        id,
        type: 'end',
        label: 'End',
        endMessage: 'Workflow completed',
        summaryFlag: false,
      };
    default:
      throw new Error(`Unknown node type: ${type}`);
  }
}

