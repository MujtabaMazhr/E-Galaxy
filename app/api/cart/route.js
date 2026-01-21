import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [],cart_array = [];
let send_data = false,send_cart = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (!(file.profile_name)){
        cart_array.push(file);console.log("file; ",file);
        send_cart = true;
        await fs.writeFile("Cart.json",JSON.stringify(cart_array,null,2));
        return NextResponse.json(file,{headers});
    }
}
export async function GET(request){
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
        const { searchParams } = new URL(request.url);
        let cart_data = "",username = searchParams.get("profile_name");
        try{
            cart_data = await fs.readFile("Cart.json","utf-8");
            send_cart = true;
            let json_file = JSON.parse(cart_data),array = [];
            console.log("File: ",json_file);
            for (let index=0;index<=json_file.length-1;index++){
                console.log("Completed Cart: ",json_file[index].username,"Cart Sent: ",send_cart);
                if (send_cart==true&&json_file[index].username==username){
                    console.log("COndition Satisfied.");
                    array.push({order_details:json_file[index]});
                }
            }
            return NextResponse.json(array,{headers});
        }
        catch(error){
            cart_data = "No Cart Response",send_cart = false;
            console.log("No Cart Response:");
        }
}
export async function OPTIONS() {
    return NextResponse.json({}, {
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
        }
    });
}
