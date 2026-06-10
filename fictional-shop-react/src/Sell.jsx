import './App.css'
import React, { useState } from 'react';



function Sell(){
    const [inputName, value] = useState('');
    const clear = () =>{
        value('');
    }
    return(
        <div id="sellBox">
            <div id="sell">
                <h1>Have an item you want to add to the Fictional Shop?</h1>
                <h2>Well then fill out this form to add it!*</h2>
                <div id="application">
                    <input placeholder='Name' value={inputName} id="nameApply" onChange={(e) => value(e.target.value)} />
                    <textarea placeholder='Description' id="descApply"></textarea>
                    {/* I realized that imgUploadSection class can be used for both the cost thing and the file thing lol */}
                    <div id="imgUploadSection"><h3 style={{color:'green',fontSize:'20px'}}>$</h3><input type="number" id="moneyApply" placeHolder="cost"></input></div>
                    <div id="imgUploadSection"><h3>Upload an image!</h3><input type="file" id="imgApply" accept='image/*'></input></div>
                    <button id="sumbitThing" onClick={clear}>Sumbit!</button>
                </div>
                {/* last element */}
                <p>*It doesn't actually do anything, its all pretend lol</p>
            </div>
        </div>
    );
}
export default Sell;