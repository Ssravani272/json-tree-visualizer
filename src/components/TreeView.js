import React, { forwardRef, useEffect, useState, useCallback } from 'react';
import ReactFlow, { Background, Controls, useNodesState, useEdgesState, MiniMap, addEdge } from 'reactflow';
import 'reactflow/dist/style.css';
import { convertJsonToNodesAndEdges } from './JsonToTree';
import CustomNode from './CustomNode';

const TreeView = forwardRef(({ jsonData, onInit }, ref) => {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const nodeTypes = { custom: CustomNode };

    const handleInit = useCallback((instance) => {
        if (onInit) onInit(instance); // send instance to parent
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
        <div className="tree-view">
            <ReactFlow
                // nodeTypes={nodeTypes}
                nodes={nodes.map((n) => ({ ...n, style: { background: getNodeColor(n.data.type) } }))}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView
                onInit={handleInit}
                onConnect={onConnect}
                ref={ref}
            // reactFlowInstance={handleInit}
            >
                <Background />
                {/* <MiniMap /> */}
                <Controls />
            </ReactFlow>
        </div>
    );
});

export default TreeView;