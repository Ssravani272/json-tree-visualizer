import React, { useState } from 'react';
import '../App.css';

const sampleJson = {
    user: {
        name: 'Sruthi',
        age: 26,
        hobbies: ['reading', 'traveling'],
    },
    active: true,
};


export default function JsonInput({ onVisualize, error }) {
    const [text, setText] = useState(JSON.stringify(sampleJson, null, 2));

    const handleClear = () => {
        console.log('clear the input textarea');
        setText('');
    };

    return (
        <div className="json-input">
            <textarea
                rows="12"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your JSON here..."
            />
            {error && <p className="error">{error}</p>}
            <div className='json-btns'>
                <button className='gen-btn' onClick={() => onVisualize(text)}>Generate Tree</button>
                <button className='clear-btn' onClick={handleClear}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        </div>
    );
}