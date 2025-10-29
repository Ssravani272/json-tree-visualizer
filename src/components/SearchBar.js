import React, { useState } from 'react';
import { toPng } from 'html-to-image';


export default function SearchBar({ reactFlowInstance, treeRef }) {
    const [query, setQuery] = useState('');
    const [message, setMessage] = useState('');

    const handleSearch = () => {
        if (!reactFlowInstance) {
            setMessage('Tree not ready yet.');
            return;
        }

        const nodes = reactFlowInstance.getNodes?.() || [];
        const found = nodes.find((n) => n.data.path === query);

        if (found) {
            reactFlowInstance.fitView({ nodes: [found], duration: 500 });
            setMessage('Match found!');
        } else {
            setMessage('No match found.');
        }
    };

    const handleDownload = async () => {
        if (!treeRef?.current) return;
        const viewport = treeRef.current.querySelector('.react-flow__viewport');
        toPng(viewport, { backgroundColor: '#fff', pixelRatio: 2 }).then((dataUrl) => {
            const link = document.createElement('a');
            link.download = 'tree.png';
            link.href = dataUrl;
            link.click();
        });
        console.log('download the tree');
    }

    const handleClear = () => {
        if (!reactFlowInstance) return;
        reactFlowInstance.setNodes([]);
        reactFlowInstance.setEdges([]);
        setMessage('');
        console.log('clear the tree');
    }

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
            <button className='download-btn' onClick={handleDownload}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{ width: 18, height: 20 }}>
                    <path d="M16 13l-4 4-4-4h3V8h2v5h3zm4-7h-4V4h4c1.11 0 2 .89 2 2v12c0 1.11-.89 2-2 2H4c-1.11 0-2-.89-2-2V6c0-1.11.89-2 2-2h4v2H4v12h16V6z" />
                </svg>
            </button>
            <button className='clear-btn' onClick={handleClear}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            {message && <p className='msg'>{message}</p>}
        </div>
    );
}