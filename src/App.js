import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import VendorLandingPage from "./Components/VendorLandingPage/VendorLandingPage";
import LandingPage from "./Components/LandingPage/LandingPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ Route for the vendor landing page */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/ListYourService" element={<VendorLandingPage />} />
      </Routes>
    </Router>
  );
}

export default App;
