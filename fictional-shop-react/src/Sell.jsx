import './App.css'
import React, { useState } from 'react';



function Sell(){
    const [inputName, nameValue] = useState('');
    const [inputDesc, descValue] = useState('');
    const [inputMoney, moneyValue] = useState('');
    const [inputImg, imgValue] = useState('');
    const clear = () =>{
        if(inputName.trim() ===""){
            alert('Give it a name! We need to know what to call it!');
        }
        if(inputDesc.trim() ===""){
            alert("Give a description! We need to know what it is!")
        }
        if(inputMoney.trim()==""){
            alert("Give a cost! (if its free do 0, don't leave it empty)")
        }
        if(inputImg.trim()===""){
            alert("Put an image! How else do we know how it looks?")
        }
        else{
        nameValue('');
        descValue('');
        moneyValue('');
        imgValue('');
        alert("application sent!");
        }
        
       
    }
    return(
        <div id="sellBox">
            <div id="sell">
                <h1>Have an item you want to add to the Fictional Shop?</h1>
                <h2>Well then fill out this form to add it!*</h2>
                <div id="application">
                    <input placeholder='Name' value={inputName} id="nameApply" onChange={(e) => nameValue(e.target.value)} />
                    <textarea placeholder='Description' value={inputDesc} id="descApply" onChange={(e) => descValue(e.target.value)} />
                    {/* I realized that imgUploadSection class can be used for both the cost thing and the file thing lol */}
                    <div id="imgUploadSection"><h3 style={{color:'green',fontSize:'20px'}}>$</h3><input value={inputMoney} type="number" id="moneyApply" placeholder="cost" onChange={(e) => moneyValue(e.target.value)} /></div>
                    <div id="imgUploadSection"><h3>Upload an image!</h3><input value={inputImg} type="file" id="imgApply" accept='image/*' onChange={(e) => imgValue(e.target.value)} /></div>
                    <button id="sumbitThing" onClick={clear}>Sumbit!</button>
                </div>
                {/* last element */}
                <p>*It doesn't actually do anything, its all pretend lol</p>
            </div>
        </div>
    );
}
export default Sell;