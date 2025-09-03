import React from 'react';
import "./App.css";
import Heading from './components/Heading';
import Slogan from './components/Slogan';
import ClockTime from './components/ClockTime';

function App() {
  return (
    <div className='container mt-4'>

      <Heading />
      <Slogan />
      <ClockTime />

    </div>
  )
}

export default App