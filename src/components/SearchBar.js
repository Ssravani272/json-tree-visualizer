import React, { useState, useEffect } from 'react';


export default function SearchBar({ reactFlowInstance }) {
    const [query, setQuery] = useState('');
    const [message, setMessage] = useState('');
    const [highlightedNode, setHighlightedNode] = useState(null);

    const handleSearch = () => {
        if (!reactFlowInstance) {
            setMessage('Tree not ready yet.');
            return;
        }

        const nodes = reactFlowInstance.getNodes?.() || [];
        const found = nodes.find((n) => n.data.path === query);

        if (found) {
            reactFlowInstance.fitView({ nodes: [found], duration: 500 });
            setHighlightedNode(found.id); // ✅ save the highlighted node ID
            setMessage('✅ Match found!');
        } else {
            setMessage('❌ No match found.');
            setHighlightedNode(null); // clear highlight if not found
        }
    };

    // Remove highlight after 2 seconds
    useEffect(() => {
        if (highlightedNode) {
            const timer = setTimeout(() => setHighlightedNode(null), 2000);
            return () => clearTimeout(timer);
        }
    }, [highlightedNode]);

    // Add glow/highlight effect dynamically
    useEffect(() => {
        if (!reactFlowInstance) return;

        reactFlowInstance.setNodes((nodes) =>
            nodes.map((n) => {
                const isHighlighted = n.id === highlightedNode;

                return {
                    ...n,
                    style: {
                        ...n.style,
                        transition: "all 0.3s ease-in-out",
                        background: isHighlighted
                            ? "#ffeb3b" // bright yellow
                            : n.data.type === "object"
                                ? "#a0b7ff"
                                : n.data.type === "array"
                                    ? "#98f5d0"
                                    : "#ffd27f",
                        border: isHighlighted ? "3px solid #f44336" : "1px solid #ccc",
                        boxShadow: isHighlighted
                            ? "0 0 25px 5px rgba(244, 67, 54, 0.7)" // strong glowing red halo
                            : "none",
                        transform: isHighlighted ? "scale(1.1)" : "scale(1)", // subtle zoom
                        zIndex: isHighlighted ? 10 : 1, // bring to front
                    },
                };
            })
        );
    }, [highlightedNode, reactFlowInstance]);




    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Enter JSON path (e.g. $.user.name)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <button className='search-btn' onClick={handleSearch}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
            {message && <p>{message}</p>}
        </div>
    );
}