//still have tons to work on this lol
import './App.css'
import React, { useState } from 'react';

function Navbar(){
  return(
    <nav id="nav">
      <h1>Fictional Shop</h1>
      <input placeholder="Search 🔍"></input>
      {/* make an onclick that takes the user to another page withing the react website */}
      <a><img src="https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg" /></a>
    </nav>
  );
}

export default function Website(){
  return(
    <>
      <Navbar />
    </>
  );
}