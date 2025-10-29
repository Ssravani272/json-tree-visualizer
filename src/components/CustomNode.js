import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';

const CustomNode = ({ data }) => {
    const [showTooltip, setShowTooltip] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(data.path || '');
        alert(`Copied path: ${data.path}`);
    };

    return (
        <div
            className="relative bg-white border border-gray-300 rounded-lg p-2 shadow-md hover:shadow-lg transition"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onClick={handleCopy}
            style={{ cursor: 'pointer', width: 150, textAlign: 'center' }}
        >
            <div className="font-semibold text-gray-800 truncate">{data.label}</div>
            <div className="text-xs text-gray-500 truncate">{String(data.value)}</div>

            {/* Tooltip on hover */}
            {showTooltip && (
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap z-50">
                    Path: {data.path}
                    <br />
                    Value: {String(data.value)}
                </div>
            )}

            <Handle type="target" position={Position.Top} />
            <Handle type="source" position={Position.Bottom} />
        </div>
    );
};

export default CustomNode;
