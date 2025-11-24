import React from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './App.css';
function App() {
  return (
    <div className="App">
       <header className="app-header">
          <h1>Todo Application</h1>
          <p>Manage your tasks efficiently</p>
        </header>
        
        <main className="app-main">
          <AddTask />
          <ListTask />
        </main>
    </div>
  );
}

export default App;
