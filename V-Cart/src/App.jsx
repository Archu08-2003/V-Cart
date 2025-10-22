import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Footer from "./Components/Footer/Footer";

// Pages
import Home from "./Pages/Home/Home";
import Men from "./Pages/Fashion/Men";
import Women from "./Pages/Fashion/Women";
import Kids from "./Pages/Fashion/Kids";``
import Beauty from "./Pages/Beauty/Beauty";
import Electronics from "./Pages/Electronics/Electronics";
import Footwear from "./Pages/Footwear/Footwear";
import HomeAppliances from "./Pages/HomeAppliances/HomeAppliances";
import Groceries from "./Pages/Groceries/Groceries";
import SearchResults from "./Pages/SearchResults/SearchResults";
import Cart from "./Pages/Cart/Cart";
import Payment from "./Pages/Payment/Payment";
import CollaborativeCart from "./Pages/CollaborativeCart/CollaborativeCart";

function App() {
  return (
    <Router>
      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fashion/men" element={<Men />} />
        <Route path="/fashion/women" element={<Women />} />
        <Route path="/fashion/kids" element={<Kids />} />
        <Route path="/beauty" element={<Beauty />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/footwear" element={<Footwear />} />
        <Route path="/home-appliances" element={<HomeAppliances />} />
        <Route path="/groceries" element={<Groceries />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/collaborativecart" element={<CollaborativeCart />} />
      </Routes>

      {/* ✅ Global Footer (visible everywhere) */}
      <Footer />
    </Router>
  );
}

export default App;
