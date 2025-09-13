import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [],orders = [];
let send_data = false,send_order = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    console.log("Order Delivery: ",file);orders.push(file);
    send_delivery = true;
    await fs.writeFile("Delivery.json",JSON.stringify(orders));
    return NextResponse.json(file);
}
export async function GET(request){
    let data = "",orders = "",deliveries = "";
    try{
        deliveries = await fs.readFile("Delivery.json","utf-8");
        send_delivery = true;
        if (send_delivery==true){return NextResponse.json({order_delivery:JSON.parse(deliveries)});}
    }
    catch(error){
        deliveries = "No Delivery Response";
        console.log("No Delivery Response:");
    }
}