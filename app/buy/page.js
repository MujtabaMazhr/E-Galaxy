"use client"
import { useState,useRef,useEffect } from "react"
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Suspense } from "react";
import "./page.css"

export default function ProductBuyers(){
    let [show_animation,showAnimation] = useState(false);
    let video_ref = useRef(),[sizes_variable,setSizesVariable] = useState(""),[payment_method,setPaymentMethod] = useState(""),sizes_ref = useRef(),[show_order_details,showOrderDetails] = useState(false),[show_button,setShowButton] = useState(false),[show_button2,setShowButton2] = useState(false),list_refs = [useRef(),useRef(),useRef()];
    let [address,setAddress] = useState(),[landmark,setLandmark] = useState();
    let [name,setName] = useState(""),[price,setPrice] = useState(""),[size,setSize] = useState(""),[phone_number,setPhoneNumber] = useState("");
    useEffect(()=>{
      //const search_parameters = useSearchParams();
      const search_parameters = new URLSearchParams(window.location.search);
      /*let name = search_parameters.get("name");
      let price = search_parameters.get("price");
      let size = search_parameters.get("size");
      let phone_number = search_parameters.get("phone_number");*/
      setName(search_parameters.get("name"));setPrice(search_parameters.get("price"));setSize(search_parameters.get("price"));setPhoneNumber(search_parameters.get("phone_number"));
    },[]);
    let [quantity,setQuantity] = useState(1),username = "",input_refs = [useRef(),useRef()],[order_number,setOrderNumber] = useState("")
    if (typeof window!=="undefined"){username = localStorage.getItem("username");}
    useEffect(()=>{
      if (typeof window!=="undefined"){setOrderNumber(localStorage.getItem("order_number"));}
    },[]);
    if (video_ref.current){video_ref.current.playbackRate = 0.76;}
    setTimeout(()=>{showAnimation(false)},2000);
    useEffect(()=>{document.title = "E-Galaxy - Buy"},[])
    function displayPicture(event){
      const listItems = event.target.parentNode.querySelectorAll("li");
      if (event.target.style.listStyleType=="circle"){
        listItems.forEach(item => {
          item.style.listStyleType = "circle";
        });
        event.target.style.listStyleType = "disc";
      }
      else{
        listItems.forEach(item => {
          item.style.listStyleType = "circle";
        });
        event.target.style.listStyleType = "circle";
      }
      console.log("Size: ",sizes_variable);
      listItems.forEach(item=>{
        if (item.style.listStyleType=="circle"){setSizesVariable(event.target.textContent);}
        if (item.style.listStyleType=="size"){setSizesVariable("");}
      });
    }
    function scrollDown(event){
      window.scrollBy({top:550,behavior:"smooth"});showOrderDetails(true);setOrderNumber(`${order_number.slice(0,-1)}`+`${Number(order_number[String(order_number).length-1])+1}`)
      /*if (Number(String(order_number).length-1)>=9){
        setOrderNumber(`${order_number.slice(0,order_number.length-2)}`+`${0}`);
      }*/
    }
    function colorButton1(event){event.target.style.backgroundColor = "rgb(120,120,255)",event.target.style.cursor = "pointer";}
    function discolorButton1(event){event.target.style.backgroundColor = "rgb(2, 2, 54, 1)";}
    function showProduct(){
        let product_info = [
                <div style={{position:"relative",top:"-200vh",fontSize:"10vw"}}>{name}</div>,
                <div style={{position:"relative",top:"-198vh",fontSize:"10vw"}}>Rs. {price}</div>,
                //<div style={{position:"relative",top:"-196vh",fontSize:"5vw"}}>{size}</div>,
                <div style={{position:"relative",top:"-196vh",fontSize:"3vw",display:"flex",gap:"60px",listStyleType:"circle",marginLeft:"45px"}} onClick={displayPicture} ref={sizes_ref}>
                  {String(size).includes("2")&&<li>XXL</li>}
                  {String(size).includes("1")&&<li>XL</li>}
                  {String(size).includes("L")&&<li>L</li>}
                  {String(size).includes("M")&&<li>M</li>}
                  {String(size).includes("S")&&<li>S</li>}
                </div>,
                <img src={`/${name}.png`} style={{width:"35vw",height:"35vw",position:"relative",top:"-275vh",left:"48vw"}} className="product_picture"></img>,
          ]
          console.log("Size: ",size);console.log("Size Variable: ",sizes_variable);
        return product_info;
    }
    function selectPaymentMethod(event){
      for (let index=0;index<=list_refs.length-1;index++){list_refs[index].current.style.listStyleType = "circle";}
      event.target.style.listStyleType = "disc";
      setPaymentMethod(event.target.textContent);console.log(event.target.textContent);
    }
    async function fetchData(){
      let response = await fetch("https://e-galaxy-server.up.railway.app/api/orders",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({"order":"","order_details":{"Product_Name":`${name}`,"Product_Price":`${price}`,"Product_Size":`${sizes_variable}`,"Quantity":`${quantity}`,"Address":`${address}`,"Landmark":`${landmark}`,"Username":`${username}`,"Order_Number":`${order_number}`,"Payment_Method":`${payment_method}`,"Phone_Number":`${phone_number}`}})
      });
      let data = await response.json();
      return data;
    }
    async function getData(){
      let data = await fetchData();
      console.log("Data: ",data);
      //if (data!=""||data!=null){window.location.href = "/"}
    }
    function placeOrder(event){
      console.log("Order Number: ",order_number);
      if (event.target.textContent!="Order Placed"){getData();}
      event.target.textContent = "Order Placed";
    }
    function placeBuyButton(){
      let button = "";
      if ((sizes_variable=="XXL"||sizes_variable=="XL"||sizes_variable=="L"||sizes_variable=="M"||sizes_variable=="S")&&(payment_method!=""&&payment_method!=null)){
        button = <div style={{borderRadius:"20px",width:"98vw",height:"30px",backgroundColor:"rgb(2, 2, 54, 1)",position:"relative",top:"-275vh",display:"flex",justifyContent:"center",alignItems:"center",marginTop:"50px",fontSize:"small"}} className="buy_button" onMouseEnter={colorButton1} onMouseLeave={discolorButton1} onClick={scrollDown}>Buy Now</div>
      }
      return button;
    }
    function checkValue(event){
      event.target.value!=""?setShowButton(true):setShowButton(false);
      event.target.value!=""?setAddress(event.target.value):setAddress("");
      console.log("Address: ",address);
    }
    function checkValue2(event){
      event.target.value!=""?setShowButton2(true):setShowButton2(false);
      event.target.value!=""?setLandmark(event.target.value):setLandmark("");
      console.log("Landmark: ",landmark);
    }
    function showPOButton(){
      let code = "";
      if (show_button==true&&show_button2==true&&sizes_variable!=""){
        code = <div><button style={{borderRadius:"20px",width:"15vw",height:"4vw",backgroundColor:"rgb(2, 2, 54, 1)",position:"relative",top:"-275vh",display:"flex",justifyContent:"center",alignItems:"center",marginTop:"20vh",fontSize:"x-small",border:"none"}} className="place_order_button" onMouseEnter={colorButton1} onMouseLeave={discolorButton1} onClick={placeOrder}>Place Order</button></div>
      }
      return code;
    }
    if (typeof window !== "undefined"){localStorage.setItem("order_number",order_number);}
    return(
        <>
          <div style={{width:"100vw",height:"100vh",overflow:"hidden"}} className="bg_video">
            {show_animation==true&&<DotLottieReact src="https://lottie.host/2440792c-32cc-4c8b-8db6-7019e993ff88/CX26Y5xevg.lottie" loop autoplay style={{width:"60vw",height:"60vw",position:"relative",left:"19vw",top:"-10vw"}}/>}
            {show_animation==false&&<video src="/bg_video2.mp4" className="bg_video2" loop autoPlay playsInline autoFocus ref={video_ref}></video>}
          </div>
          <div style={{width:"100vw",height:"100vh",position:"relative",top:"-200vh",overflowY:"visible"}} className="content">
            {show_animation==false&&<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Solid_black.svg/1024px-Solid_black.svg.png" style={{width:"200vw",height:"300vh",position:"relative",top:"",opacity:"0"}}></img>}
            <Suspense fallback={<div></div>}><div className="Product_Info">{show_animation==false&&showProduct()}</div> </Suspense>
            <div style={{display:"flex",justifyContent:"center"}}>
              <div style={{listStyleType:"circle",display:"flex",gap:"30px",position:"relative",top:"-270vh",fontSize:"2vw"}}>
                <div>Select Payment Method: </div>
                <li ref={list_refs[0]} onClick={selectPaymentMethod}>Cash</li>
                <li ref={list_refs[1]} onClick={selectPaymentMethod}>Easypaisa/Jazzcash</li>
                <li ref={list_refs[2]} onClick={selectPaymentMethod}>Bank Account</li>
              </div>
            </div>
            {placeBuyButton()}
            <div style={{position:"relative",top:"-260vh",display:"flex",justifyContent:"center"}}>
              {show_order_details==true&&<div style={{fontSize:"7vw"}}>Confirm Order</div>}
            </div>
            <div style={{position:"relative",top:"-260vh",display:"flex",justifyContent:"center",marginLeft:"7vw"}}>
             <div style={{display:"inline"}}>
              {show_order_details==true&&[
                 <div style={{fontSize:"4vw",display:"flex",gap:"10vw",marginTop:"25px"}}>
                  <div>Product</div>
                  <div>{name}</div>
                 </div>,
                 <div style={{fontSize:"4vw",display:"flex",gap:"15.5vw",marginTop:"25px"}}>
                  <div>Price</div>
                  <div>Rs. {Number(price)*quantity}</div>
                 </div>,
                 <div style={{fontSize:"4vw",display:"flex",gap:"17.5vw",marginTop:"25px"}}>
                  <div>Size</div>
                  <div>{sizes_variable}</div>
                 </div>,
                 <div style={{fontSize:"4vw",display:"flex",gap:"9vw",marginTop:"25px"}}>
                  <div>Quantity</div>
                  <div style={{display:"flex",gap:"15px"}}>
                    <img src="/plus.png" style={{filter:"invert(1)",width:"3vw",height:"3vw",marginTop:".9vw"}} onClick={()=>{setQuantity(quantity+1)}}></img>
                    <div>{quantity}</div>
                    <img src="/minus.png" style={{filter:"invert(1)",width:"3vw",height:"3vw",marginTop:".9vw"}} onClick={()=>{
                      setQuantity(quantity-1);
                      if (quantity<=1){setQuantity(1);}
                    }}></img>
                  </div>
                 </div>,
                 <div style={{fontSize:"4vw",display:"flex",gap:"5vw",marginTop:"25px"}}>
                  <div>Your Address</div>
                  <div><input type="text" className="address_input" ref={input_refs[0]} onChange={checkValue}></input></div>
                 </div>,
                 <div style={{fontSize:"4vw",display:"flex",gap:"5vw",marginTop:"25px"}}>
                  <div>Landmark</div>
                  <div><input type="text" className="address_input2" ref={input_refs[1]} onChange={checkValue2}></input></div>
                 </div>
                ]
              }
             </div>
            </div>
            <div style={{display:"flex",justifyContent:"center"}}>
              {show_order_details==true&&showPOButton()}
            </div>
          </div>
        </>
    )
}