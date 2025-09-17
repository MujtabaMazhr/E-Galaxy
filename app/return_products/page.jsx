"use client"
import { useState,useRef,useEffect } from "react";
import html2canvas from "html2canvas";;
import "./page.css";

export default function Return_Products(){
    let [design,setDesign] = useState(""),array = [],[usernames,setUsernames] = useState([]),[phone_numbers,setPhoneNumbers] = useState([]),[addresses,setAddresses] = useState([]),[landmarks,setLandmarks] = useState([]),[order_numbers,setOrderNumbers] = useState([]),[prices,setPrices] = useState([]);
    let info_arrays = [[],[],[],[],[],[]];
    async function getResponse(){
        const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/return_products");
        const response = await fetching.json();
        return response;
    }
    async function getData(){
        let data = await getResponse();
        console.log("Data: ",data);
        for (let index=0;index<=data.data.length-1;index++){
            array.push(data.data[index].data);info_arrays[0].push(data.data[index].username);info_arrays[1].push(data.data[index].phone_number);info_arrays[2].push(data.data[index].address);info_arrays[3].push(data.data[index].order_number);info_arrays[4].push(data.data[index].landmark);info_arrays[5].push(data.data[index].price);
            console.log(data.data[index].address);
        }
        setDesign(array);setUsernames(info_arrays[0]);setPhoneNumbers(info_arrays[1]);setAddresses(info_arrays[2]);setLandmarks(info_arrays[2]);setOrderNumbers(info_arrays[3]);setLandmarks(info_arrays[4]);setPrices(info_arrays[5]);
        console.log(addresses);console.log("Length: ",array.length);
    }
    getData();
    async function takeResponse(message,index){
        const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/request1",{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({request:`${message}`,order_number:`${order_numbers[index]}`,username:`${usernames[index]}`})
        });
        const response = await fetching.json();
        return response;
    }
    async function cancelReturn(event){
        let data = await takeResponse(`The Product with Order Number ${order_numbers[event.target.id]} Cannot be Returned.`,event.target.id);
        console.log(data);
        event.target.textContent = "Canceled";
    }
    async function proceedReturn(event){
        let data = await takeResponse(`The Product with Order Number ${order_numbers[event.target.id]} will be Returned Soon.`,event.target.id);
        console.log(data);
        event.target.textContent = "Done";
    }
    function showProducts(){
        let list = [];
        for (let index=0;index<=design.length-1;index++){
            list.push(<div>
                <img src={`${design[index]}`} style={{width:"300px",height:"250px"}}></img>
                <div>Username: {usernames[index]}</div>
                <div>Phone Number: {phone_numbers[index]}</div>
                <div>Address: {addresses[index]}</div>
                <div>Landmark: {landmarks[index]}</div>
                <div>Order Number: {order_numbers[index]}</div>
                <div>Price: {prices[index]}</div>
                <div style={{display:"flex",gap:"35px"}}>
                    <div style={{backgroundColor:"rgb(2,2,54)",borderRadius:"17px",width:"65px",height:"40px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}} id={`${index}`} onClick={proceedReturn}>Okay</div>
                    <div style={{backgroundColor:"rgb(2,2,54)",borderRadius:"17px",width:"65px",height:"40px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}} id={`${index}`} onClick={cancelReturn}>Cancel</div>
                </div>
            </div>
            );
        }
        return list;
    }
    return(
        <>
          <div className="Container" style={{fontFamily:`"Saira",sans-serif`,fontWeight:"1"}}>
            <div style={{display:"flex",flexWrap:"wrap",marginTop:"180px",marginLeft:"55px"}}>{showProducts()}</div>
          </div>
        </>
    )
}