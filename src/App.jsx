import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import PopupForm from "./components/PopupForm";

function App() {
  const [showPopup, setShowPopup] = useState(false);

  const handleOpenPopup = () => setShowPopup(true);
  const handleClosePopup = () => setShowPopup(false);

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <Navbar />
      <Hero onAction={handleOpenPopup} />
      <Features />
      <Gallery />
      <Testimonials />
      <Pricing onAction={handleOpenPopup} />
      <FAQ />
      <Footer />
      <PopupForm open={showPopup} onClose={handleClosePopup} />
    </div>
  );
}

export default App;
