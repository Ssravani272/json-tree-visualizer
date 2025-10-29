import React, { forwardRef, useEffect, useCallback } from 'react';
import ReactFlow, { Background, Controls, useNodesState, useEdgesState, addEdge } from 'reactflow';
import 'reactflow/dist/style.css';
import { convertJsonToNodesAndEdges } from './JsonToTree';

const TreeView = forwardRef(({ jsonData, onInit }, ref) => {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    const handleInit = useCallback((instance) => {
        if (onInit) onInit(instance);
    }, [onInit]);

    const onConnect = useCallback(
        (params) => setEdges((eds) => addEdge(params, eds)),
        [setEdges]
    );

    useEffect(() => {
        const { nodes, edges } = convertJsonToNodesAndEdges(jsonData);
        setNodes(nodes);
        setEdges(edges);
    }, [jsonData]);

    const getNodeColor = (type) => {
        switch (type) {
            case 'object':
                return '#8b5cf6'; // purple
            case 'array':
                return '#22c55e'; // green
            default:
                return '#f59e0b'; // yellow
        }
    }

    return (
        <div ref={ref} className="tree-view" style={{ position: "relative" }}>
            <ReactFlow
                onNodeClick={(_, node) => navigator.clipboard.writeText(node.data.path)}
                nodes={nodes.map((n) => ({ ...n, style: { background: getNodeColor(n.data.type) } }))}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView
                onInit={handleInit}
                onConnect={onConnect}
                ref={ref}
            >
                <Background />
                <Controls />
            </ReactFlow>
        </div>
    );
});

export default TreeView;