import React, { useState, useCallback, useRef } from 'react';
import JsonInput from './components/JsonInput';
import TreeView from './components/TreeView';
import ControlsPanel from './components/ControlsPanel';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [jsonData, setJsonData] = useState(null);
  const [error, setError] = useState('');
  const [theme, setTheme] = useState('light');
  const treeRef = useRef();
  const [reactFlowInstance, setReactFlowInstance] = useState(null);


  const handleVisualize = (text) => {
    try {
      const parsed = JSON.parse(text);
      setJsonData(parsed);
      setError('');
    } catch (e) {
      setError('Invalid JSON. Please fix syntax.');
    }
  };

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <div className={`app ${theme}`}>
      <div className='head-panel'>
        <h1 className='title'>JSON Tree Visualizer</h1>
        <ControlsPanel onToggleTheme={handleToggleTheme} theme={theme} />
      </div>
      <div className='app-panel'>
        <div className="json-panel">
          <JsonInput onVisualize={handleVisualize} error={error} />
        </div>
        <div className='tree-panel'>
          {jsonData ? (
            <>
              <SearchBar reactFlowInstance={reactFlowInstance} treeRef={treeRef} />
              <TreeView ref={treeRef} jsonData={jsonData} onInit={setReactFlowInstance} />
            </>
          ) : (<p>No JSON Data to Generate Tree </p>)}
        </div>
      </div>
    </div>
  );
}

export default App;
