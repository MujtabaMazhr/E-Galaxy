import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [],cart_array = [];
let send_data = false,send_cart = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    if (!(file.profile_name)){
        cart_array.push(file);console.log("file; ",file);
        send_cart = true;
        await fs.writeFile("Cart.json",JSON.stringify(cart_array,null,2));
        return NextResponse.json(file);
    }
    else{
        let cart_data = "";
        console.log("Received Post Request from Cart Page: ",file);
        try{
            cart_data = await fs.readFile("Cart.json","utf-8");
            send_cart = true;
            let json_file = JSON.parse(cart_data);
            for (let index=0;index<=json_file.length-1;index++){
                console.log("Completed Cart: ",json_file[index].username,"Cart Sent: ",send_cart);
                if (send_cart==true&&json_file[index].username==file.profile_name){
                    console.log("COndition Satisfied.");
                    return NextResponse.json({order_details:JSON.parse(cart_data)});
                }
            }
        }
        catch(error){
            cart_data = "No Cart Response",send_cart = false;
            console.log("No Cart Response:");
        }        
    }
}
/*export async function GET(request){
    let data = "",cart_data = "",deliveries = "";
    try{
        cart_data = await fs.readFile("Cart.json","utf-8");
        send_cart = true;
        console.log("Completed Cart: ",cart_data,"Cart Sent: ",send_cart);
        if (send_cart==true){
            console.log("COndition Satisfied.");
            return NextResponse.json({order_details:JSON.parse(cart_data)});
        }
    }
    catch(error){
        cart_data = "No Cart Response",send_cart = false;
        console.log("No Cart Response:");
    }
}*/