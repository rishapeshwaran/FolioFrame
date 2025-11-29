// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import PortfolioRenderPage from './PortfolioRenderPage'

// function App() {
//   return (
//     <>
//     <PortfolioRenderPage></PortfolioRenderPage>
//     </>
//   )
// }
// export default App


import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PortfolioRenderPage from './PortfolioRenderPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* This route will match URLs like /rishi, /sara, etc. */}
        <Route path="/:username" element={<PortfolioRenderPage />} />

        {/* Optional: A default route for the homepage */}
        <Route path="/" element={
          <div className="flex items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold text-gray-700">
              Please provide a username in the URL (e.g., /rishi)
            </h1>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;