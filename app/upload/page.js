"use client"
import {useEffect, useRef, useState} from "react";
import "./page.css";

export default function Upload_Pictures(){
  let [number,setNumber] = useState(1);
  let [array,setArray] = useState([]);
  let [data_array1,setDataArray1] = useState([]),[data_array2,setDataArray2] = useState([]),[data_array3,setDataArray3] = useState([]),[data_array4,setDataArray4] = useState([]),[data_array5,setDataArray5] = useState([]);
  let refs = [useRef(null),useRef(null),useRef(null),useRef(null)],[show_button,setShowButton] = useState(false);
  async function sendData(){
    const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/data",{
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(
        {"data1":data_array1,"data2":data_array2,"data3":data_array3,"data4":data_array4,"data5":data_array5}
      )
    });
    let response = await fetching.json();
    return response;
  }
  /*Don't Change the Code.*/
  async function sendDatatoServer(event){
    let response = await sendData();
    console.log(response);
    event.target.style.backgroundColor = "rgb(120,120,255)";
  }
  function disColorButton(event){
    event.target.style.backgroundColor = "rgb(2,2,54)";
  }
  function handleError(event){
    event.target.style.display = "none";
    setNumber(number-1);console.log("Number: ",number);
  }
  function handleKey1(event){
    if (event.key=="Enter"){
      setDataArray1([...data_array1,[event.target.value]]);refs[0].current.focus();
      console.log("Value: ",event.target.value);console.log("Main Data Array: ",data_array1);
    }
  }
  function handleKey2(event){
    if (event.key=="Enter"){
      setDataArray2([...data_array2,[event.target.value]]);refs[1].current.focus();
      console.log("Value: ",event.target.value);console.log("Main Data Array: ",data_array2);
    }
  }
  function handleKey3(event){
    if (event.key=="Enter"){
      setDataArray3([...data_array3,[event.target.value]]);refs[2].current.focus();
      console.log("Value: ",event.target.value);console.log("Main Data Array: ",data_array4);
    }
  }
  function handleKey4(event){
    /*if (event.key=="Enter"){
      setDataArray4([...data_array4,[event.target.value]]);
      sendDatatoServer();console.log("Value: ",event.target.value);
      console.log("Main Data Array: ",data_array4);
      //localStorage.setItem("data_array1",JSON.stringify(data_array1));localStorage.setItem("data_array2",JSON.stringify(data_array2));localStorage.setItem("data_array3",JSON.stringify(data_array3));localStorage.setItem("data_array4",JSON.stringify(data_array4));
    }*/
    if (event.key=="Enter"){
      setDataArray4([...data_array4,[event.target.value]]);refs[3].current.focus();
      console.log("Value: ",event.target.value);console.log("Main Data Array: ",data_array4);
    }
  }
  async function handleKey5(event){
    if (event.key=="Enter"){
      setDataArray5([...data_array5,[event.target.value]]);
      console.log("Value: ",event.target.value);
      console.log("Main Data Array: ",data_array5);setShowButton(true);
      //localStorage.setItem("data_array1",JSON.stringify(data_array1));localStorage.setItem("data_array2",JSON.stringify(data_array2));localStorage.setItem("data_array3",JSON.stringify(data_array3));localStorage.setItem("data_array4",JSON.stringify(data_array4));
    }
  }
  return(
    <>
      <div style={{fontFamily:`"Saira",sans-serif`,fontSize:"xxx-large",fontWeight:"1"}}>E-Galaxy Server Interface</div>
      <div style={{display:"flex",justifyContent:"center",marginTop:"25px",gap:"8px"}}>
        <input type="text" placeholder="Enter Product Name" onKeyDown={handleKey1}></input>
        <input type="text" placeholder="Enter Product Price" ref={refs[0]} onKeyDown={handleKey2}></input>
        <input type="text" placeholder="Enter Product Size" ref={refs[1]} onKeyDown={handleKey3}></input>
        <input type="text" placeholder="Enter Product Type" ref={refs[2]} onKeyDown={handleKey4}></input>
      </div>
      <div style={{marginTop:"35px",display:"flex",justifyContent:"center"}}>
        <input type="text" placeholder="AI-Tokens" ref={refs[3]} onKeyDown={handleKey5} style={{textAlign:"center"}}></input>
      </div>
      {
        show_button==true&&
        <div style={{display:"flex",justifyContent:"center"}}>
          <div style={{backgroundColor:"rgb(2,2,54)",borderRadius:"12px",display:"flex",width:"90px",height:"50px",justifyContent:"center",alignItems:"center",fontFamily:`"Saira",sans-serif`,fontWeight:"1S",marginTop:"25px",cursor:"default"}} onClick={sendDatatoServer} onMouseLeave={disColorButton}>Send Data</div>
        </div>
      }
    </>
  )
}