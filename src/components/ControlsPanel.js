import React from 'react';
import '../App.css';



export default function ControlsPanel({ onToggleTheme, theme }) {
    const isDark = theme === "dark";

    return (
        <div className="controls-panel">
            <div className="theme-toggle" onClick={onToggleTheme}>
                <div className={`toggle-slider ${isDark ? "dark" : "light"}`}>
                    <span className="toggle-label left">☀️ </span>
                    <span className="toggle-label right">🌙 </span>
                    <div className="toggle-thumb" />
                </div>
            </div>
        </div>
    );
}