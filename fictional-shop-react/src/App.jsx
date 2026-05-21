//still have tons to work on this lol
import './App.css'
import React, { useState } from 'react';

function Navbar(){
  //fix
  return(
    <nav id="nav">
      <h1>Fictional Shop</h1>
      <input placeholder="Search 🔍"></input>
      {/* make an onclick that takes the user to another page withing the react website */}
      <img Link to="/Profile.jsx" src="https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg" />
    </nav>
  );
}
function Banner(){
  return(
    <div id="banner"></div>
  );
}

export default function Website(){
  return(
    <>
      <Navbar />
      <Banner />
      <h1 style={{textAlign:'center',fontSize:'60px',fontFamily:'arial'}}>Shop</h1>
    </>
  );
}