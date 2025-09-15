import '../styles/TopNavbar.css';
import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Image from 'react-bootstrap/Image';
import logo from '.././asset/logo.svg';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import profilePic from '.././asset/profile pic 1.png';
import icon from '.././asset/icon _arrow down.svg';
import icon2 from '.././asset/icon _logout_.svg';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function TopNavbar() {
  
  const [showDropdown, setShowDropdown] = useState(false);

  const navigate = useNavigate();

  return (
    <Navbar collapseOnSelect expand="lg" fixed='top' className="custom-navbar shadow-md justify-content-center" bg="white">
      <Container>
        <Navbar.Brand href="#">
          <Image src={logo} alt="logo"/>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav" className='navbar-collapse'>
          <div className="navbar-center-group">
            <Nav className="custom-nav">
              <NavLink to="/dashboard" className={({isActive}) => isActive ? 'custom-tap active' : 'custom-tap'}>Dashboard</NavLink>
              <NavLink to="/Mission" className={({isActive}) => isActive ? 'custom-tap active' : 'custom-tap'}>Mission</NavLink>
              <NavLink to="/officer" className={({isActive}) => isActive ? 'custom-tap active' : 'custom-tap'}>Officers</NavLink>
            </Nav>
            <Form className="d-flex custom-form-nav">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button className='custom-Btn'>Search</Button>
            </Form>
            <div className='profile-wrapper' onClick={() => setShowDropdown(!showDropdown)}>
              <Image src={profilePic} alt="profilPic" className='profile-pic'/>
              <Image src={icon} alt="arrow" className={`dropdown-arrow ${showDropdown ? 'rotate' : ''}`} />
            </div>
          </div>
          {showDropdown && (
            <div className='dropdown-menu-custom'>
              <button type="button" className='logout-btn' onClick={() => navigate('/Login')}>
                <Image className='logout-btn' src={icon2} alt="logout"/>
                Logout
              </button>
            </div>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default TopNavbar;