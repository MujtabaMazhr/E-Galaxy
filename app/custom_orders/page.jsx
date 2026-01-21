"use client"
import { useState,useRef,useEffect } from "react"
import "./page.css"

export default function Orders(){
    let [orders_length,setOrdersLength] = useState(0),[orders,setOrders] = useState([]),[order_conditions,setOrderConditions] = useState([]);
    let order_conditions_array = [],input_refs = [useRef()],[orders_count,setOrdersCount] = useState("");
    useEffect(()=>{if (typeof window !== "undefined"){setOrdersCount(JSON.parse(localStorage.getItem("count")))}},[]);
    let order_sent = [],[server_discount_offer,setServerDiscountOffer] = useState("1"),[offer,setOffer] = useState("");
    let button_ref = [],[message,setMessage] = useState("");
    if (orders_count==null){setOrdersCount(-1);}
    for (let index=0;index<=100;index++){
        order_sent.push("Start");
    }
    for (let index=0;index<=100;index++){
        if (typeof window !== "undefined"){
            order_sent[index] = localStorage.getItem(`Custom_Order_Index${index}`);
            if (order_sent[index]==null){order_sent[index] = "Start";}
        }
    }
    //let [address,setAddress] = useState(),[landmark,setLandmark] = useState(),[name,setName] = useState(),[sizes_variable,setSizesVariable] = useState(),[quantity,setQuantity] = useState();
    async function fetchData(){
        const fetching = await fetch("/api/design_images");
        const response = await fetching.json();
        return response;
    }
    async function getData(){
        let data = await fetchData();
        //console.log("Orders: ",data);console.log("Orders Length: ",data.order_details.length);
        //console.log("Received from Server: ",data);
        setOrdersLength(data.order_details.length);setOrders(data.order_details);
        console.log("Received Data: ",data);console.log("Test Data: ",data.order_details[0].order_details)
    }
    getData();//console.log("Username: ",username);
    async function fetchMessage(){
        const fetching = await fetch("/api/order_completion");
        const response = await fetching.json();
        return response;
    }
    async function getMessage(){
      let data = await fetchMessage();
      console.log("Order Completion Message: ",data.order_details[0].Order_Number);setMessage(data.order_details[0].completion_message);
      for (let index=0;index<=orders_length-1;index++){
        if (data.order_details[0].Order_Number.includes(orders[index].order_number)){
          console.log("Order Index: ",index);
          button_ref[index].current.textContent = "Completed";
        }
      }
    }
    getMessage();
    for (let index=0;index<=orders_length-1;index++){order_conditions_array.push("Started...");}
    for (let index=0;index<=100;index++){button_ref.push(useRef());/*console.log("Button Ref's Index: ",index);console.log("Button Refs Array: ",button_ref);*/}
    async function postData(index){
        const fetching = await fetch("/api/deliveries",{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({"order_delivery":"","order":{"Product_Name":`${orders[index].product_name}`,"Product_Price":`${orders[index].product_price}`,"Product_Size":`${orders[index].Product_Size}`,"Address":`${orders[index].address}`,"Quantity":`Custom Design`,"Landmark":`${orders[index].landmark}`,"Man_Index":`${input_refs[0].current.value}`,"Order_Number":`${orders[index].order_number}`,"Payment_Method":`${orders[index].payment_method}`}})
        });
        const response = await fetching.json();
        return response;
    }
    async function sendData(index){
        let data = await postData(index);
        console.log("Posted Data: ",data);
        //console.log("Sent Data to the Delivery Man: ",data);console.log("Index: ",index);
        return data;
    }
    function process1Order(event){
        if (input_refs[0].current.value!=""){
            if (event.target.textContent!="Pending..."){
                //console.log("Condition Satisfied.");
                setOrdersCount(orders_count+1);//console.log("Orders Count: ",orders_count);
            }
            sendData(event.target.id);//console.log("Button ID: ",event.target.id);
            event.target.textContent,order_sent[event.target.id] = "Pending...","Pending..."
            localStorage.setItem(`Custom_Order_Index${event.target.id}`,order_sent[event.target.id]);
        }
    }
    function showOrders(){
        let cards = [];
        for (let index=orders.length-1;index>=0;index--){
            cards.push(
                <div style={{marginLeft:"35px"}}>
                    <img src={`${orders[index].design}`} style={{width:"20vw"}}></img>
                    <div style={{marginLeft:"65px"}}>Username: {orders[index].username}</div>
                    <div style={{marginLeft:"65px"}}>Order Number: {orders[index].order_number}</div>
                    <div style={{marginLeft:"65px"}}>Price: {String(orders[index].product_price).slice(String(orders[index].product_price).length-4,String(orders[index].product_price).length)}</div>
                    <div style={{marginLeft:"65px"}}>Size: {orders[index].product_size}</div>
                    <div style={{marginLeft:"65px"}}>Payment Method: {orders[index].payment_method}</div>
                    <div style={{marginLeft:"65px"}}>Address: {orders[index].address}</div>
                    <div style={{display:"flex",gap:"70px",marginLeft:"105px"}}>
                        <div onClick={process1Order} style={{width:"75px",marginLeft:"-10px",height:"40px",backgroundColor:"rgb(2, 2, 54, 1)",display:"flex",justifyContent:"center",borderRadius:"16px",alignItems:"center"}} id={`${index}`} ref={button_ref[index]}>{order_sent[index]}</div>
                    </div>
                </div>
            )
        }
        return cards;
    }
    /*if (username!=""){useEffect(()=>{setFlexMargin("-55vh");},[]);}
    if (username==""){useEffect(()=>{setFlexMargin("45px");},[]);}*/
    return(
        <>
         <div style={{width:"100vw",height:"100vh"}} className="Container">
            <div style={{display:"flex",justifyContent:"center",marginTop:"50px"}}>
                <input type="text" className="address_input" ref={input_refs[0]} placeholder="Enter Delivery Man Name for Next Delivery:"></input>
            </div>
            <div style={{gap:"4vw",display:"flex",width:"100%",height:"100%",flexWrap:"wrap",marginTop:"50px"}}>{showOrders()}</div>
         </div>
        </>
    )
}
