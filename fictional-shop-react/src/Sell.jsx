import './App.css'
import React, { useState } from 'react';

function Sell(){
    return(
        <div id="sellBox">
            <div id="sell">
                <h1>Have an item you want to add to the Fictional Shop?</h1>
                <h2>Well then fill out this form to add it!*</h2>
                <div id="application">
                    {/* work soon */}
                    <input placeholder='Name' id="nameApply"></input>
                    <input placeholder='Description' id="descApply"></input>
                    <input type="number" id="moneyApply" placeHolder="$$$"></input>
                    <div id="imgUploadSection"><h3>Upload an image!</h3><input type="file" id="imgApply"></input></div>
                </div>
                {/* last element */}
                <p>*It doesn't actually do anything, its all pretend lol</p>
            </div>
        </div>
    );
}
export default Sell;