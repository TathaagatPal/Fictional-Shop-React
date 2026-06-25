//still have tons to work on this lol

import './App.css'
import React, { useState } from 'react';
import Sell from './Sell.jsx'
import Item from './Item.jsx'

function Navbar(){
  return(
    <nav id="nav">
      <h1>Fictional Shop</h1>
      <input placeholder="Search 🔍"></input>
      {/* make an onclick that takes the user to another page withing the react website */}
      {/* Ok the whole react router thing is something for later not right now */}
      <img src="https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg" />
       {/* <button>test</button> */}
    </nav>
  );
}
function Banner(){
  return(
    <div id="banner"></div>
  );
}
function Footer(){
  return(
    <footer id="footer">
      <h1>@Fictional Shop</h1>
      <p>placeholder</p>
      <p>placeholder</p>
      <p>placeholder</p>
      <p>placeholder</p>
    </footer>
  );
}

function Home(){
  return(
    <>
        <Navbar />
        <Banner />
        <h1 style={{textAlign:'center',fontSize:'60px',fontFamily:'arial'}}>Sell</h1>
        <Sell />
        {/* put the selling thing over here later */}
        <h1 style={{textAlign:'center',fontSize:'60px',fontFamily:'arial'}}>Shop</h1>
        <div id="shopSection">
          <Item name="test" image="https://bigrat.monster/media/bigrat.jpg" cost="1" desc="testing" amount={0}/>
          <Item name="test" image="https://bigrat.monster/media/bigrat.jpg" cost="1" desc="testing" amount={0}/>
          <Item name="test" image="https://bigrat.monster/media/bigrat.jpg" cost="1" desc="testing" amount={0}/>
          <Item name="test" image="https://bigrat.monster/media/bigrat.jpg" cost="1" desc="testing" amount={0}/>
          <Item name="test" image="https://bigrat.monster/media/bigrat.jpg" cost="1" desc="testing" amount={0}/>
        </div>
        <Footer />
    </>
  );
}

export default Home;