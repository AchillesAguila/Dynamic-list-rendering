import React, { useState } from 'react';

function App() {
  // Subtask 2.1 & 2.2: Define initial data and store in State
  const [items, setItems] = useState([
    { id: 1, text: 'Learn React State' },
    { id: 2, text: 'Master the Map function' }
  ]);
  
  const [inputValue, setInputValue] = useState('');

  // Subtask 4.1: Add Item to List
  const addItem = () => {
    // Subtask 5.2: Validate User Input
    if (inputValue.trim() === '') return;

    const newItem = {
      id: Date.now(), // Unique ID for the key prop
      text: inputValue
    };

    setItems([...items, newItem]); // Spread operator to update state
    setInputValue(''); // Clear input
  };

  // Subtask 4.2: Remove Item from List
  const removeItem = (id) => {
    const updatedList = items.filter(item => item.id !== id);
    setItems(updatedList);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dynamic List Manager</h1>

      {/* Input Section */}
      <input 
        type="text" 
        value={inputValue} 
        onChange={(e) => setInputValue(e.target.value)} 
        placeholder="Enter new item..."
      />
      <button onClick={addItem}>Add Item</button>

      <hr />

      {/* Subtask 5.1: Handle Empty List Scenario */}
      {items.length === 0 ? (
        <p>Your list is empty. Add something above!</p>
      ) : (
        <ul>
          {/* Subtask 3.1 & 3.2: Render List Dynamically with Map and Key */}
          {items.map((item) => (
            <li key={item.id}>
              {item.text} 
              <button 
                onClick={() => removeItem(item.id)} 
                style={{ marginLeft: '10px', color: 'red' }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;     