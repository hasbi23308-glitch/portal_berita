import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';


// Import halaman yang tadi dibuat (walau isinya masih kosong)
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import FormArticle from './pages/FormArticle.js';


function App() {
  return (
    <div>
      <nav style={{ padding: '20px', background: '#f0f0f0', marginBottom: '20px' }}>
        <h2>Portal Berita SMK</h2>
        <Link to="/" style={{ marginRight: '15px' }}>Beranda Pembaca</Link>
        <Link to="/dashboard">Dashboard Admin</Link>
      </nav>


     
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tambah-berita" element={<FormArticle />} />
          <Route path="/edit-berita/:id" element={<FormArticle />} />
        </Routes>
      </div>
    </div>
  );
}


export default App;



