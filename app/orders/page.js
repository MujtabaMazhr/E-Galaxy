"use client"
import { useState,useRef,useEffect } from "react"
import "./page.css"

export default function Orders(){
    let [orders_length,setOrdersLength] = useState(0),[orders,setOrders] = useState([]),[order_conditions,setOrderConditions] = useState([]);
    let order_conditions_array = [],input_refs = [useRef()],[orders_count,setOrdersCount] = useState("");
    useEffect(()=>{if (typeof window !== "undefined"){setOrdersCount(JSON.parse(localStorage.getItem("count")));}},[]);
    let order_sent = [],[server_discount_offer,setServerDiscountOffer] = useState("1"),[offer,setOffer] = useState("");
    let button_ref = [],[username,setUserName] = useState("a"),[flex_margin,setFlexMargin] = useState("0px"),[message,setMessage] = useState("");
    let [delivery_man,setDeliveryMan] = useState("");
    useEffect(()=>{document.title = "E-Galaxy - Orders"},[])
    if (orders_count==null){setOrdersCount(-1);}
    for (let index=0;index<=100;index++){
      if (typeof window !== "undefined"){
        order_sent[index] = localStorage.getItem(`Order_Index${index}`);
        if (order_sent[index]==null){order_sent[index] = "Start";}
      }
    }
    //let [address,setAddress] = useState(),[landmark,setLandmark] = useState(),[name,setName] = useState(),[sizes_variable,setSizesVariable] = useState(),[quantity,setQuantity] = useState();
    async function fetchData(){
        const fetching = await fetch(`/api/orders?message=${"server"}`);
        const response = await fetching.json();
        return response;
    }
    async function getData(){
        let data = await fetchData();
        //console.log("Orders: ",data);console.log("Orders Length: ",data.order_details.length);
        //console.log("Received from Server: ",data);
        setOrdersLength(data.order_details.length);setOrders(data.order_details);
        //console.log("Orders Username: ",orders[index].order_details.Username);
    }
    async function fetchOffer(){
        const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/get_discount");
        const response = await fetching.json();
        console.log("Response.json: ",response);
        return response;
    }
    async function getOffer(){
        let offer_data = await fetchOffer();
        console.log("Offer Data: ",offer_data);setUserName(offer_data.profile_name);
        if (offer_data.offer!=offer){setOffer(offer_data.offer);}
        if (offer_data.final_offer==""){console.log("Deal Completed.");}
    }
    getData();//getOffer();//console.log("Username: ",username);
    async function fetchMessage(){
        const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/order_completion");
        const response = await fetching.json();
        return response;
    }
    async function getMessage(){
      let data = await fetchMessage();
      setMessage(data.order_details[data.order_details.length-1].completion_message);setDeliveryMan(data.order_details[0].delivery_man);
      //console.log("Order Completion Message: ",data.order_details[data.order_details.length-1].completion_message);
      for (let index=0;index<=orders_length-1;index++){
        if (data.order_details[data.order_details.length-1].Order_Number.includes(orders[index].order_details.Order_Number)){
          console.log("Order Index: ",index);
          //button_ref[index].current.textContent = "Completed";
          order_sent[index] = "Completed";
          if (typeof window!=="undefined"){localStorage.setItem(`Order_Index${index}`,order_sent[index]);}
        }
      }
    }
    getMessage();
    //for (let index=0;index<=orders_length-1;index++){console.log("Product Name INdex: ",orders[index].order_details.Product_Price)}
    function handleKey(event){
        if (event.key=="Enter"){setServerDiscountOffer(`${event.target.value}`);getDiscount(event.target.value);setOffer("");}
    }
    async function getDiscountResponse(value){
      const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/get_discount",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({offer:`${value}`,profile_name:`${username}`,server:""})
      });
      const response = await fetching.json();
      return response;
    }
    async function getDiscount(value){
      let data = await getDiscountResponse(value);
      console.log("Discount Offer Data from Server: ",data);
    }
    async function getDiscountResponse2(value){
      const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/get_discount",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({offer:`${value}`,profile_name:`${username}`,final_offer:""})
      });
      const response = await fetching.json();
      return response;
    }
    for (let index=0;index<=orders_length-1;index++){order_conditions_array.push("Started...");}
    for (let index=0;index<=100;index++){button_ref.push(useRef());/*console.log("Button Ref's Index: ",index);console.log("Button Refs Array: ",button_ref);*/}
    async function postData(index){
        const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/deliveries",{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({"order_delivery":"","order":{"Product_Name":`${orders[index].order_details.Product_Name}`,"Product_Price":`${orders[index].order_details.Product_Price}`,"Product_Size":`${orders[index].order_details.Product_Size}`,"Quantity":`${orders[index].order_details.Quantity}`,"Address":`${orders[index].order_details.Address}`,"Landmark":`${orders[index].order_details.Landmark}`,"Man_Index":`${input_refs[0].current.value}`,"Username":`${orders[index].order_details.Username}`,"Phone_Number":`${orders[index].order_details.Phone_Number}`,"Order_Number":`${orders[index].order_details.Order_Number}`,"Payment_Method":`${orders[index].order_details.Payment_Method}`}})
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
        console.log("Button Clicked:");
        if (input_refs[0].current.value!=""){
            if (event.target.textContent!="Pending..."){
                //console.log("Condition Satisfied.");
                setOrdersCount(orders_count+1);console.log("Orders Count: ",orders_count);
            }
            sendData(event.target.id);//console.log("Button ID: ",event.target.id);
            event.target.textContent,order_sent[event.target.id] = "Pending...","Pending..."
            localStorage.setItem(`Order_Index${event.target.id}`,order_sent[event.target.id]);
        }
    }
    for (let index=0;index<=orders_length-1;index++){order_sent.push("Start");}
    /*for (let index=0;index<=orders_length-1;index++){
      if (index>0&&button_ref.current){
        if (index>index-1&&button_ref[index].current.textContent=="Completed"){
          button_ref[index].current.textContent = "Completed";
        }
      }
    }*/
    function showOrders(){
        let cards = [];
        for (let index=orders.length-1;index>=0;index--){
            cards.push(
                <div style={{marginLeft:"45px"}}>
                    <img src={`/${orders[index].order_details.Product_Name}`+`.png`} style={{width:"20vw"}}></img>
                    <div style={{marginLeft:"120px"}}>{orders[index].order_details.Product_Name}</div>
                    <div style={{marginLeft:"65px"}}>Username: {orders[index].order_details.Username}</div>
                    <div style={{marginLeft:"65px"}}>Phone Number: {orders[index].order_details.Phone_Number}</div>
                    <div style={{marginLeft:"65px"}}>Order Number: {orders[index].order_details.Order_Number}</div>
                    <div style={{marginLeft:"65px"}}>Size: {orders[index].order_details.Product_Size}</div>
                    <div style={{marginLeft:"65px"}}>Address: {orders[index].order_details.Address}</div>
                    <div style={{marginLeft:"65px"}}>Total: Rs. {Number(orders[index].order_details.Product_Price)*Number(orders[index].order_details.Quantity)}</div>
                    <div style={{marginLeft:"65px"}}>Payment Method: {orders[index].order_details.Payment_Method}</div>
                    <div style={{display:"flex",gap:"70px",marginLeft:"65px"}}>
                        <div style={{width:"75px",marginLeft:"-10px",height:"40px",backgroundColor:"rgb(2, 2, 54, 1)",display:"flex",justifyContent:"center",borderRadius:"16px",alignItems:"center"}} id={`${index}`} ref={button_ref[index]} onClick={process1Order}>{order_sent[index]}</div>
                    </div>
                </div>
            )
        }
        return cards;
    }
    /*if (username!=""){useEffect(()=>{setFlexMargin("-55vh");},[]);}
    if (username==""){useEffect(()=>{setFlexMargin("45px");},[]);}*/
    async function sendFinalOffer(){
      let data = await getDiscountResponse2(offer);
      setServerDiscountOffer(`${offer}`);getDiscount(offer);
    }
    return(
        <>
         <div style={{width:"100vw",height:"100vh"}} className="Container">
            <div className="Logo" style={{display:"flex",marginLeft:"2vw",marginTop:"9vh",gap:"-10px"}}>
              <img src="/galaxia_logo.png" width={"62px"} height={"62px"} style={{marginTop:"5px",borderRadius:"50px"}}></img>
              <h1 style={{fontWeight:"1",marginLeft:"15px",marginTop:"15px"}}>E-Galaxy</h1>
            </div>
            {/*<div className="offer_board" style={{height:"100vh",position:"relative",left:"29vw"}}><div style={{width:"39%",height:"25%",backgroundColor:"rgb(19,19,19)",borderRadius:"20px",marginLeft:"18px",color:"white",zIndex:"100",cursor:"default"}}>
              <div style={{borderRadius:"12px",border:"0px solid white",width:"60%",height:"25%",display:"flex",position:"relative",top:"10%",left:"10px"}}><p style={{marginLeft:"10px",fontSize:"2vw",marginTop:"20px"}}>Enter Your Offer Below:</p></div>
              <div style={{borderRadius:"12px",border:"0px solid white",width:"20%",height:"25%",display:"flex",position:"relative",top:"16%",left:"10px"}}><input className="offer_input" style={{marginLeft:"10px",fontSize:"80%",marginTop:"20px",border:"none",width:"120px",height:"60px",backgroundColor:"rgb(21,21,21)",fontFamily:`"Saira",sans-serif`}} onKeyDown={handleKey} placeholder={`Enter Offer:`}></input></div>
            </div>
            <div style={{width:"25vw",height:"20vh",backgroundColor:"rgb(12,12,12)",borderRadius:"20px",display:"flex",justifyContent:"center",alignItems:"center",marginTop:"50px",position:"relative",left:"100px"}} className="message_board">
              <div style={{width:"81%",height:"73%",cursor:"default",backgroundColor:"rgb(30,30,30)",borderRadius:"19px",marginTop:"40px"}}>
                <div style={{display:"inline-block",marginTop:"25px",marginLeft:"17px"}}>
                  <div>Client Offer: </div>
                  <div>Rs.{offer}</div>
                  <div style={{backgroundColor:"rgba(2, 2, 54, 1)",cursor:"default",display:"flex",justifyContent:"center",fontSize:"medium",alignItems:"center",borderRadius:"7px",width:"75%",height:"30%",position:"relative",top:"65px",left:"-56%"}} onClick={sendFinalOffer}>Okay</div>
                </div>
              </div>
            </div>
            </div>*/}
            <div style={{display:"flex",justifyContent:"center",marginTop:`${flex_margin}`}}>
                <input type="text" className="address_input" ref={input_refs[0]} placeholder="Enter Delivery Man Name for Next Delivery:"></input>
            </div>
            {<div style={{marginLeft:"35px"}}>{message}</div>}
            <div style={{gap:"4vw",display:"flex",width:"100%",height:"100%",flexWrap:"wrap"}}>{showOrders()}</div>
         </div>
        </>
    )
}
