"use client"
import { useState,useRef,useEffect } from "react"
import Link from "next/link";
import "./page.css"

export default function Cart(){
    let [cart_products,setCartProducts] = useState([]),carts_array = [],usernames = [],[profile_names,setProfileNames] = useState([]);
    let username = "";
    if (typeof window !== "undefined"){username = localStorage.getItem("username");}
    useEffect(()=>{document.title = "E-Galaxy - Cart"},[])
    /*async function getResponse(){
        const fetching = await fetch("/api/cart",{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({profile_name:`${username}`})
        });
        const response = await fetching.json();
        return response;
    }*/
   async function getResponse(){
    const fetching = await fetch(`/api/cart?profile_name=${username}`);
    const response = await fetching.json();
    return response;
   }
    async function getData(){
        let data = await getResponse();
        console.log("Received Cart Data from Server: ",data);
        for (let index=0;index<=data.length-1;index++){
            //console.log("Condition Satisfied.");
            carts_array.push(data[index].order_details.products_to_cart);
            console.log("Array; ",carts_array);
        }
        setCartProducts(carts_array);//setProfileNames(usernames);
        //console.log("Carts Array: ",carts_array);
        //console.log("Carts Products SIzes: ",cart_products[0].data2[0]);
        console.log(data);
    }
    if (username!=null){getData();}
    function colorButton1(event){event.target.style.backgroundColor = "rgb(120,120,255)"}
    function discolorButton1(event){
      event.target.textContent = "Buy Now"
      event.target.style.backgroundColor = "rgba(2, 2, 54, 1)"
    }
    /*function returnSizes(){
      let list = [];
      for (let index=0;index<=cart_products.length-1;index++){
        if (String(cart_products[index].data2[0]).includes("2X")){list.push("XXL, ");}
        if (String(cart_products[index].data2[0]).includes("1X")){list.push("XL, ");}
        if (String(cart_products[index].data2[0]).includes("Large")){list.push("L, ");}
        if (String(cart_products[index].data2[0]).includes("Medium")){list.push("M, ");}
        if (String(cart_products[index].data2[0]).includes("Small")){list.push("S");}
      }
      return list;
    }*/
    function displayCart(){
        let products = [];
        for (let index=0;index<=cart_products.length-1;index++){
            products.push(
            <div style={{marginLeft:"50px"}}>
                <img src={`/${cart_products[index].data0[0]}`+`.png`} style={{width:"350px",height:"350px",marginLeft:"-80px"}}></img>
                <div>
                    <div>Product Name: {cart_products[index].data0[0]}</div>
                    <div>Product Price: {cart_products[index].data1[0]}</div>
                </div>
                <div id="Buy" style={{width:"13vh",height:"5vh",backgroundColor:"rgba(2, 2, 54, 1)",borderRadius:"25px",border:"none",display:"flex",justifyContent:"center",alignItems:"center",marginLeft:"45px",marginTop:"20px"}} onMouseEnter={colorButton1} onMouseLeave={discolorButton1}><Link href={{pathname:"/buy",query:{name:`${cart_products[index].data0[0]}`,price:`${cart_products[index].data1[0]}`,size:`${cart_products[index].data2[0]}`}}}>Buy Now</Link></div>
            </div>
           )   
        }
        return products;
    }
    return(
        <>
            <div className="Logo" style={{display:"flex",marginLeft:"2vw",marginTop:"9vh",gap:"-10px"}}>
              <img src="/galaxia_logo.png" width={"62px"} height={"62px"} style={{marginTop:"5px",borderRadius:"50px"}}></img>
              <h1 style={{fontWeight:"1",marginLeft:"15px",marginTop:"15px"}}>E-Galaxy</h1>
            </div>
           <div className="Container" style={{overflow:"scroll",display:"flex",gap:"15vw",width:"100vw",height:"100vh",position:"relative",top:"-50px",left:"60px"}}>{displayCart()}</div>
        </>
    )
}
