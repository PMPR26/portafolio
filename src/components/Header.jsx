import React from 'react';
import foto from '../img/foto.jpeg';

import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <img src={foto} alt="Patricia Marlene Pinto Rodriguez" className="profile-pic"/>
      <h1>Patricia Marlene Pinto Rodríguez</h1>
      <p>Full Stack Software Developer</p>
    </header>
  )
}

export default Header;
