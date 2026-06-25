import './App.css'
import React, { useState } from 'react';

function Item({name, image, cost, desc,amount}){
    
    const [count, Count] = useState(0)
    const Change = () =>{
        Count(count + 1);
    }
    return(
        <div className="item">
            <h1>{name}</h1>
            <img src={image}/>
            <p>{desc}</p>
             <h3>${cost}</h3>
            <div style={{display:'flex',flexWrap:'wrap',gap:'20px'}}><button onClick={Change}>Buy</button><h3 style={{marginTop:'10px',fontSize:'20px'}}>{count}</h3></div>
        </div>
    );
}
export default Item;