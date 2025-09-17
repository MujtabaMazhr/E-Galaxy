"use client"
import { useState,useRef,useEffect } from "react"
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import CameraCapture from "../components/CameraCapture"
import "./page.css"

export default function Orders_List(){
    let [product_name,setProductName] = useState(""),[product_price,setProductPrice] = useState(""),[quantity,setQuantity] = useState(""),[product_size,setProductSize] = useState(""),[address,setAddress] = useState(""),[landmark,setLandmark] = useState(""),[order_number,setOrderNumber] = useState("");
    let [design_name,setDesignName] = useState(""),[design_price,setDesignPrice] = useState(""),[design_size,setDesignSize] = useState(""),[design_address,setDesignAddress] = useState(""),[design,setDesign] = useState(""),[design_number,setDesignNumber] = useState("");
    let array = [[],[],[],[],[],[],[],[]],[order_completion_message,setOrderCompletionMessage] = useState("");
    let orders_list = [],[show_custom_orders,showCustomOrders] = useState(false),[show_return_ui,showReturnUI] = useState(false);
    let designs = [[],[],[],[],[],[]],refs = [useRef(null),useRef(null),useRef(null),useRef(null),useRef(null),useRef(null)],[selected_reason,setSelectedReason] = useState(""),[show_animation,setShowAnimation] = useState(false),[show_camera,setShowCamera] = useState(false);
    let username = "",phone_number = "",[request,setRequest] = useState(""),[request_index,setRequestIndex] = useState(0);
    if (typeof window!=="undefined"){username = localStorage.getItem("username");}
    if (typeof window!=="undefined"){phone_number = localStorage.getItem("phone_number");}
    useEffect(()=>{document.title = "E-Galaxy - Orders-List"},[])
    async function getResponse(){
        const fetching = await fetch(`https://e-galaxy-server.up.railway.app/api/orders?username=${username}`);
        const response = await fetching.json();
        return response;
    }
    async function getData(){
        const data = await getResponse();
        console.log("Received Orders from Server: ",data);console.log("Order Data: ",data.order_details[0].order_details.Product_Name);
        for (let index=0;index<=data.order_details.length-1;index++){
            if (data.order_details[index].order_details.Username==username){
                array[0].push(data.order_details[index].order_details.Product_Name);array[1].push(data.order_details[index].order_details.Product_Price);array[2].push(data.order_details[index].order_details.Quantity);array[3].push(data.order_details[index].order_details.Product_Size);array[4].push(data.order_details[index].order_details.Address);array[5].push(data.order_details[index].order_details.Landmark);array[6].push(data.order_details[index].order_details.Order_Number);
            }
        }
        console.log("Array 0: ",array[0]);console.log("Array 1: ",array[1]);
        setProductName(array[0]);setProductPrice(array[1]);setQuantity(array[2]);setProductSize(array[3]);setAddress(array[4]);setLandmark(array[5]);setOrderNumber(array[6]);
    }
    useEffect(()=>{getData();},[]);
    async function takeMessage(){
        const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/order_completion");
        const response = await fetching.json();
        return response;
    }
    async function getCompletedOrderMessage(){
        let message = await takeMessage();
        console.log("Message: ",message.order_details[message.order_details.length-1]);
        for (let index=0;index<=product_name.length-1;index++){
            if ((message.order_details[message.order_details.length-1].Order_Number==order_number[index])||(message.order_details[message.order_details.length-1].Order_Number==design_number[index])){setOrderCompletionMessage(message.order_details[message.order_details.length-1].Order_Number);}
        }
    }
    getCompletedOrderMessage();console.log("Order Completion Message: ",order_completion_message);
    console.log("Product Size: ",product_size);console.log("Product Quantity: ",quantity);console.log("Address: ",address);
    async function getResponse2(){
        const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/design_images");
        const response = await fetching.json();
        return response;   
    }
    async function getCustomDesigns(){
        let data = await getResponse2();
        console.log(data);
        for (let index=0;index<=data.order_details.length-1;index++){
            if (data.order_details[index].username==username){designs[0].push(data.order_details[index].product_name);designs[1].push(data.order_details[index].product_price);designs[2].push(data.order_details[index].product_size);designs[3].push(data.order_details[index].address);designs[4].push(data.order_details[index].order_number);designs[5].push(data.order_details[index].design);}
        }
        setDesignName(designs[0]);setDesignPrice(designs[1]);setDesignSize(designs[2]);setDesignAddress(designs[3]);setDesignNumber(designs[4]);setDesign(designs[5]);
    }
    if (show_custom_orders==true){getCustomDesigns();}
    function showOrdersList(){
        for (let index=product_name.length-1;index>=0;index--){
            orders_list.push(<div style={{display:"flex",marginTop:"75px"}}>
            <div style={{marginLeft:"4vw"}}> 
                <div>Name: {product_name[index]}</div>
                <div>Price: {product_price[index]}</div>
                <div>Size: {product_size[index]}</div>
                <div>Quantity: {quantity[index]}</div>
                <div>Address: {address[index]}</div>
                <div>Landmark: {landmark[index]}</div>
                <div>Order Number: {order_number[index]}</div>
                {(order_number[index]==order_completion_message)&&
                    <div style={{display:"flex",marginLeft:"-50px"}}>
                        <div style={{display:"flex",justifyContent:"center",backgroundColor:"rgb(2, 2, 54, 1)",width:"95px",height:"45px",alignItems:"center",borderRadius:"15px",marginTop:"10px",marginLeft:"80px"}} onClick={()=>{if (!(request.includes(order_number[index])&&request.includes("Cannot be Returned"))){showReturnUI(true);setRequestIndex(index)}}}>Return</div>
                        <div style={{display:"flex",justifyContent:"center",backgroundColor:"rgb(2, 2, 54, 1)",width:"95px",height:"45px",alignItems:"center",borderRadius:"15px",marginTop:"10px",marginLeft:"80px"}}>Completed</div>
                    </div>
                }
            </div>
            <div><img src={`/${product_name[index]}.png`} style={{width:"150px",height:"150px",marginTop:"",position:"relative",left:"-80px"}}></img></div>
        </div>)
        }
        return orders_list;
    }
    function showCustomDesigns(){
        let designs_list = [];
        for (let index=design_name.length-1;index>=0;index--){
            designs_list.push(<div style={{display:"flex",marginTop:"75px"}}>
            <div style={{marginLeft:"4vw"}}> 
                <div>Name: {design_name[index]}</div>
                <div>Price: {design_price[index]}</div>
                <div>Size: {design_size[index]}</div>
                <div>Order Number: {design_number[index]}</div>
                <div>Address: {design_address[index]}</div>
                {(design_number[index]==order_completion_message)&&<div style={{display:"flex",justifyContent:"center",backgroundColor:"rgb(2, 2, 54, 1)",width:"95px",height:"45px",alignItems:"center",borderRadius:"15px",marginTop:"10px",marginLeft:"80px"}}>Completed</div>}
            </div>
            <div><img src={`${design[index]}`} style={{width:"150px",height:"100px",marginTop:""}}></img></div>
        </div>)
        }
        return designs_list;
    }
    console.log("Order Completion Message: ",order_completion_message);console.log("Order Number",order_number);console.log("Design Number: ",design_number);
    function selectReason(event){
        console.log("Reasoned");
        for (let index=0;index<=refs.length-1;index++){
            if (refs[index].current){refs[index].current.style.listStyleType = "circle";}
        }
        event.target.style.listStyleType = "disc";
        setSelectedReason(event.target.textContent);
    }
    async function processReturn(){
        setShowAnimation(true);
        if ((selected_reason!="Don't Get what I have Ordered"||selected_reason!="There is a Defact in the Parcel")){sendInfo();}
    }
    async function getResponse3(image){
      const fetching = await fetch("https://e-galaxy-server.up.railway.app/api/return_products",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({"data":`${image}`,"username":`${username}`,"phone_number":`${phone_number}`,"address":`${address[request_index]}`,"landmark":`${landmark[request_index]}`,"order_number":`${order_number[request_index]}`,"price":`${product_price[request_index]}`})
      });
      const response = await fetching.json();
      return response;
    }
    async function sendInfo(){
        console.log("Send the Info: ");
        let data = await getResponse3("/unknown_shirt.png");
        console.log(data);
    }
    function showRequest(){
        return(
           <div style={{position:"relative",top:"-45px",fontSize:"1.5vh"}}>{request}</div>
        )
    }
    function returnUI(){
        if (show_animation==true){
            setTimeout(()=>{
                setShowAnimation(null);
                if (selected_reason=="Don't Get what I have Ordered"||selected_reason=="There is a Defact in the Parcel"){setShowCamera(true);}
                else{showReturnUI(false);}
            },2800);
        }
        return(
            <>
              <div style={{backgroundColor:"rgb(20,20,20)",width:"300px",height:"460px",position:"relative",top:"-170px"}}>
                <img src="/close_icon.png" style={{position:"relative",top:"-25px",left:"-15px",width:"2vh",height:"2vh"}} onClick={()=>{showReturnUI(false)}}></img>
                {
                    show_animation==false&&
                    <div>
                        <div style={{display:"flex",marginTop:"25px",justifyContent:"center"}}>Select a Reason</div>
                        <div style={{marginLeft:"16%",marginTop:"70px",listStyleType:"circle"}}>
                            <li ref={refs[0]} onClick={selectReason}>I Change My Mind</li>
                            <li ref={refs[1]} onClick={selectReason}>The Delivery was too Late</li>
                            <li ref={refs[2]} onClick={selectReason}>I Mistakenly Ordered</li>
                            <li ref={refs[3]} onClick={selectReason}>Don't Get what I have Ordered</li>
                            <li ref={refs[4]} onClick={selectReason}>There is a Defact in the Parcel</li>
                            {selected_reason!=""&&<div style={{display:"flex",justifyContent:"center",alignItems:"center",backgroundColor:"rgb(2,2,54)",width:"75px",height:"45px",borderRadius:"17px",marginTop:"55px",marginLeft:"60px",cursor:"pointer"}} onClick={processReturn}>Proceed</div>}
                        </div>
                    </div>
                }
                {
                    show_animation==true&&
                    <div style={{position:"relative",top:"0px",animation:"lottie_animation 800ms ease-in 0s 1 alternate forwards",opacity:".3"}}>
                        <DotLottieReact
                          src="https://lottie.host/cd52d4dc-e712-476e-bbf8-80cd7efc0196/Pa7qGVn8iT.lottie"
                          loop
                          autoplay
                        />
                        <div style={{animation:"lottie_animation 800ms ease-in 0s 1 alternate forwards",opacity:".3",display:"flex",justifyContent:"center"}}>Thanks for Submitting!</div>
                    </div>
                }
                {
                    (show_animation==null&&selected_reason=="Don't Get what I have Ordered"||selected_reason=="There is a Defact in the Parcel")&&openCamera()
                }
              </div>
            </>
        )
    }
    function openCamera(){console.log("Open the Camera Here,");}
    async function takeRequest1(){
        const fetching = await fetch(`https://e-galaxy-server.up.railway.app/api/request1?username=${username}`);
        const response = await fetching.json();
        return response;
    }
    async function getRequest1(){
        let data = await takeRequest1();
        console.log("Requet Taken: ",data);setRequest(data.request.request);
    }
    getRequest1();
    return (
        <>
          <div className="Logo" style={{display:"flex",marginLeft:"2vw",marginTop:"9vh",gap:"-10px"}}>
            <img src="/galaxia_logo.png" width={"62px"} height={"62px"} style={{marginTop:"5px",borderRadius:"50px"}}></img>
            <h1 style={{fontWeight:"1",marginLeft:"15px",marginTop:"15px"}}>E-Galaxy</h1>
            <div style={{width:"125px",height:"55px",backgroundColor:"rgb(2,2,54)",borderRadius:"21px",marginTop:"100px",marginLeft:"-175px",display:"flex",justifyContent:"center",alignItems:"center"}} onClick={(e)=>{
                if (show_custom_orders==false){
                    showCustomOrders(true);
                    e.target.style.backgroundColor = "rgb(120,120,255)";
                }
                if (show_custom_orders==true){
                    showCustomOrders(false);
                    e.target.style.backgroundColor = "rgb(2,2,54)";
                }
            }}>Custom Orders</div>
          </div>
          <div style={{display:"flex",justifyContent:"center",fontFamily:`"Saira",sans-serif`,fontWeight:"1",position:"relative",top:"75px"}}>
            {show_return_ui==true&&returnUI()}
            {(request!=""&&show_return_ui==false)&&showRequest()}
          </div>
          <div className="container">
            {show_custom_orders==false&&showOrdersList()}
            {show_custom_orders==true&&showCustomDesigns()}
          </div>
          <div style={{display:"flex",justifyContent:"center",position:"relative",top:"-900px"}}>
            {show_camera==true&&<CameraCapture username={username} phone_number={phone_number} address={address[request_index]} landmark={landmark[request_index]} order_number={order_number[request_index]} price={product_price[request_index]}></CameraCapture>}
          </div>
        </>
    )
}