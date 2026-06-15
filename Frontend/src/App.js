import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const [target, setTarget] = useState('');
  const [algorithm, setAlgorithm] = useState('linear');
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const array = input.split(',').map(s => s.trim()).filter(Boolean);
      const res = await axios.post('http://localhost:4000/search', { array, target, algorithm });
      setResult(res.data);
    } catch (err) {
      setResult({ error: 'Request failed' });
    }
  };

  return (
    <div className="App">
      <h1>Linear vs Binary Search</h1>
      <form onSubmit={handleSubmit} className="form">
        <label>Array (comma separated)</label>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="e.g. 5,3,8,1" />

        <label>Target</label>
        <input value={target} onChange={e => setTarget(e.target.value)} placeholder="e.g. 8" />

        <label>Algorithm</label>
        <select value={algorithm} onChange={e => setAlgorithm(e.target.value)}>
          <option value="linear">Linear Search</option>
          <option value="binary">Binary Search</option>
        </select>

        <button type="submit">Search</button>
      </form>

      {result && (
        <div className="result">
          {result.error ? (
            <div className="error">{result.error}</div>
          ) : (
            <>
              <div>Index: {result.index}</div>
              <div>Time (ns): {result.durationNs}</div>
              <div>Array used: [{result.array.join(', ')}]</div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
