"use client"
import { useState,useRef,useEffect } from "react"
import "./page.css"

export default function Delivery_Page(){
    let [orders,setOrders] = useState([]),[array,setArray] = useState([]),[profile_name,setProfileName] = useState("");
    useEffect(()=>{if (typeof window !== "undefined"){setProfileName(localStorage.getItem("delivery_boy_name"));}},[]);
    useEffect(()=>{
      if (typeof window !== "undefined"){
        setProfileName(localStorage.getItem("delivery_boy_name"));
        if (profile_name==null){setProfileName("");}
      }
    },[]);
    let [delivery_man,setDeliveryMan] = useState(""),array2 = [];
    let [product_name,setProductName] = useState(""),[product_price,setProductPrice] = useState(""),[quantity,setQuantity] = useState(""),[product_size,setProductSize] = useState(""),[address,setAddress] = useState(""),[landmark,setLandmark] = useState(""),[username,setUsername] = useState(""),[order_number,setOrderNumber] = useState(""),[payment_method,setPaymentMethod] = useState(""),[phone_number,setPhoneNumber] = useState("");
    let [order_completed,setOrderCompleted] = useState(false),[show_login,showLogin] = useState(false),input_ref = useRef();
    let previous_order_numbers = [];
    //if (profile_name==null){setProfileName("");}
    async function fetchData(){
        const fetching = await fetch("/api/deliveries");
        const response = await fetching.json();
        return response;
    }
    async function getData(){
        const data = await fetchData();
        console.log("Data: ",data.order_delivery);setDeliveryMan(data.order_delivery[0].order.Man_Index)
        //array.push(data.order_delivery);console.log("Order Deliveries: ",array);
        //array2.push(data.order_delivery);setArray(array2);
        setProductName(data.order_delivery[data.order_delivery.length-1].order.Product_Name);setProductPrice(data.order_delivery[data.order_delivery.length-1].order.Product_Price);setQuantity(data.order_delivery[data.order_delivery.length-1].order.Quantity);setProductSize(data.order_delivery[data.order_delivery.length-1].order.Product_Size);setAddress(data.order_delivery[data.order_delivery.length-1].order.Address);setLandmark(data.order_delivery[data.order_delivery.length-1].order.Landmark);setUsername(data.order_delivery[data.order_delivery.length-1].order.Username);setOrderNumber(data.order_delivery[data.order_delivery.length-1].order.Order_Number);setPaymentMethod(data.order_delivery[data.order_delivery.length-1].order.Payment_Method);setPhoneNumber(data.order_delivery[data.order_delivery.length-1].order.Phone_Number);
        console.log("Order Number: ",order_number);
    }
    async function postMessage(){
        const fetching = await fetch("/api/order_completion",{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({"completion_message":`By ${profile_name} ${product_name}, ${product_price}, ${address}, ${landmark} Completed.`,"delivery_man":`${profile_name}`,"Order_Number":`${order_number}`})
        });
        const response = await fetching.json();
        return response;
    }
    /*async function postMessage2(){
        const fetching = await fetch("/api/orders",{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({completion_message:`Order ${product_name}, ${product_price}, ${address}, ${landmark} Completed.`})
        });
        const response = await fetching.json();
        return response;
    }*/
    async function sendCompletionMessage(event){
        let data = await postMessage();
        console.log("Order Delivery Completion: ",data);
        event.target.textContent = "Completed";
        setTimeout(()=>{setOrderCompleted(true);console.log("Order Should be Completed:",order_completed)},3000);
    }
    getData();console.log("Delivery Man: ",delivery_man);
    function showOrder(){
        let code = <div></div>
        if (delivery_man==profile_name){
            console.log("UI Condition Satisfied, Product Name: ",product_name);
            code = [<div style={{display:"flex",justifyContent:"center",marginTop:"8vh"}}>
                   <div style={{display:"inline"}}>
                       <div>Username: {username}</div>
                       <div>Order Number: {order_number}</div>
                       <div>Phone Number: {phone_number}</div>
                       <div>Name: {product_name}</div>
                       <div>Price: {product_price}</div>
                       <div>Size: {product_size}</div>
                       <div>Quantity: {quantity}</div>
                       <div>Address: {address}</div>
                       <div>Landmark: {landmark}</div>
                       <div>Payment Method: {payment_method}</div>
                   </div>
                   <img src={`/${product_name}.png`} style={{width:"30vw",height:"30vw"}}></img>
                   </div>,
                   <div style={{display:"flex",justifyContent:"center",gap:"45px",marginTop:"50px",cursor:"pointer"}}>
                        <div style={{backgroundColor:"rgba(2, 2, 54, 1)"}}>View Map</div>
                        <div style={{backgroundColor:"rgba(2, 2, 54, 1)"}} onClick={sendCompletionMessage}>Complete</div>
                   </div>
                ]
        }
        return code;
    }
    function login_board(){
        return(
            <>
              <div style={{display:"flex",justifyContent:"center",marginTop:"35px"}}>
                <div style={{width:"75vw",height:"48vh",backgroundColor:"rgb(18,18,18)"}}>
                  <div style={{display:"flex",justifyContent:"center",marginTop:"30px"}}><div>Set a Profile Name</div></div>
                  <div style={{display:"flex",justifyContent:"center"}}>
                    <input style={{borderRadius:"21px",border:"none",backgroundColor:"aliceblue",width:"87%",height:"37px",marginTop:"45px",color:"black",fontFamily:`"Saira",sans-serif`,fontWeight:"75"}} placeholder="Enter Your Profile Name:" className="login_input" ref={input_ref}></input>
                  </div>
                  <div style={{display:"flex",justifyContent:"center"}}>
                    <div style={{backgroundColor:"rgb(2,2,54)",width:"75px",height:"50px",borderRadius:"21px",display:"flex",justifyContent:"center",alignItems:"center",marginTop:"35px"}} onClick={saveInfo}>Save</div>
                  </div>
                </div>
              </div>
            </>
        )
    }
    async function saveInfo(){
        if (input_ref.current.value!=""){
          setProfileName(input_ref.current.value);
          if (typeof window !== "undefined"){localStorage.setItem("delivery_boy_name",input_ref.current.value);}
        }
    }
    console.log("Profile Name: ",profile_name);
    return(
        <>
          <div className="container">
            <div className="Logo" style={{display:"flex",marginLeft:"2vw",marginTop:"9vh",gap:"-10px"}}>
              <img src="/galaxia_logo.png" width={"62px"} height={"62px"} style={{marginTop:"5px",borderRadius:"50px"}}></img>
              <h1 style={{fontWeight:"1",marginLeft:"15px",marginTop:"15px"}}>E-Galaxia</h1>
            </div>
            {(profile_name==null||profile_name=="")&&login_board()}
            {(profile_name!=""||profile_name!=null)&&<h1 style={{fontWeight:"1",marginTop:"45px",marginLeft:"20px"}}>Profile Name: {profile_name}</h1>}
            {order_completed==false&&showOrder()}
          </div>
        </>
    )
}
