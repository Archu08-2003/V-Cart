// src/Components/Navbar/StoreNavbar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser, FaUsers } from "react-icons/fa";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";

function StoreNavbar() {
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (searchQuery.trim() !== "") {
      // Navigate to search results page with query parameter
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <Navbar expand="lg" bg="light" className="shadow-sm" sticky="top">
      <Container fluid>
        {/* Brand */}
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold"
          style={{ color: "#e86823", fontSize: "1.6rem" }}
        >
          VCart
        </Navbar.Brand>

        {/* Mobile toggle button */}
        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll" className="justify-content-center">
          {/* Search bar - with working functionality */}
          <Form 
            className="d-flex my-2 my-lg-0 m-lg-5" 
            style={{ width: "50%" }}
            onSubmit={handleSearch}
          >
            <Form.Control
              type="search"
              placeholder="Search products..."
              className="me-2"
              aria-label="Search"
              value={searchQuery}
              onChange={handleSearchInputChange}
              
            />
            <Button
              type="submit"
              style={{
                backgroundColor: "#e86823",
                borderColor: "#e86823",
              }}
            >
              Search
            </Button>
          </Form>

          {/* Menu links */}
          <Nav className="ms-auto align-items-lg-center mt-3 mt-lg-0" navbarScroll>
            <Nav.Link as={Link} to="/">Home</Nav.Link>

            {/* Categories dropdown */}
            <NavDropdown
              title="Categories"
              id="navbarScrollingDropdown"
              show={showCategories}
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
            >
              <NavDropdown title="Fashion" id="fashion-dropdown" drop="end">
                <NavDropdown.Item as={Link} to="/fashion/men">Men</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/fashion/women">Women</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/fashion/kids">Kids</NavDropdown.Item>
              </NavDropdown>
              <NavDropdown.Item as={Link} to="/electronics">Electronic Appliances</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/footwear">Footwear</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/home-appliances">Home Appliances</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/beauty">Beauty Products</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/groceries">Groceries</NavDropdown.Item>
            </NavDropdown>

            {/* Collaborative Cart button */}
            <Nav.Link as={Link} to="/collaborativecart" className="ms-2">
              <Button
                className="d-flex align-items-center gap-1 text-nowrap"
                style={{ backgroundColor: "#e86823", borderColor: "#e86823" }}
              >
                <FaUsers />
                <span>Collaborative Cart</span>
              </Button>
            </Nav.Link>

            {/* Cart and Profile links with icons */}
            <Nav.Link 
              as={Link} 
              to="/cart" 
              className="d-flex align-items-center gap-1 text-nowrap ms-2"
            >
              <FaShoppingCart />
              <span>Cart</span>
            </Nav.Link>

            <Nav.Link 
              as={Link} 
              to="/profile" 
              className="d-flex align-items-center gap-1 text-nowrap ms-2"
            >
              <FaUser />
              <span>Welcome aravind</span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default StoreNavbar;