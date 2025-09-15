import './App.css';
import React from 'react';
import { Routes, Route } from "react-router-dom";
import Login from './pages/login';
import Dash from './pages/Dash';
import Mission from './pages/Mission';
import Officer from './pages/officer';
import Profile from './pages/profile';
import Users from './pages/users';
import Countries from './pages/countries';
import Titles from './pages/Titles';

function App() {
  return (
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/users" element={<Users/>}/>
        <Route path="/countries" element={<Countries/>}/>
        <Route path="/Titles" element={<Titles/>}/>
        <Route path="/dashboard" element={<Dash />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/officer" element={<Officer />} /> 
        <Route path="/profile" element={<Profile />}/>
      </Routes>
  );
}

export default App;
