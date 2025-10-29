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


    return (
        <div className="json-input">
            <textarea
                rows="12"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your JSON here..."
            />
            {error && <p className="error">{error}</p>}
            <button className='json-btn' onClick={() => onVisualize(text)}>Visualize</button>
        </div>
    );
}