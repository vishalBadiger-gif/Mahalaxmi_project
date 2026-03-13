import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import styles from './Navbar.module.css';
import LogoImg from '../assets/Mahalaxmi Images/Logo1.png';
import { Link } from 'react-router-dom';

const NavbarComponents = () => {
  return (
    <Navbar expand="lg" className={styles.customNavbar} sticky="top">
      <Container>
        {/* Logo Section */}
       <Navbar.Brand className="p-0">
          <Link to='/'>
            <img src={LogoImg} className={styles.mainLogo} alt="Mahalaxmi Logo" />
          </Link>
        </Navbar.Brand>

        {/* Mobile Toggle Button */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" className={styles.toggleIcon} />

        {/* Collapsible Menu */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className={`ms-auto ${styles.navContainer}`}>
            {/* CORRECT: Use 'as={Link} to="/"' for the home route defined in App.jsx */}
            <Nav.Link as={Link} to="/" className={styles.navLink}>Home</Nav.Link>
            
            {/* CORRECT: Use 'as={Link} to="/about"' to match path="/about" in App.jsx */}
            <Nav.Link as={Link} to="/about" className={styles.navLink}>About us</Nav.Link>
         
            {/* Anchor links for sections on the same page can still use href */}
             <Nav.Link as={Link} to="/product" className={styles.navLink}> Products</Nav.Link>
            <Nav.Link as={Link} to="/contact" className={styles.navLink}> Contact</Nav.Link>
            <Nav.Link as={Link} to="/branches" className={styles.navLink}>Our Branches</Nav.Link>
          
            <Nav.Link as={Link} to="/payment-tracking" className={styles.navLink}> Payment Tracking</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponents;