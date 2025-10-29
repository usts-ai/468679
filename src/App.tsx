import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="pt-16 lg:pt-20">
        <Homepage />
      </main>
      <Footer />
    </div>
  );
}

export default App;
