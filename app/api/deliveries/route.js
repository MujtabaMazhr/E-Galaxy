import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [],orders = [];
let send_data = false,send_order = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    console.log("Order Delivery: ",file);orders.push(file);
    send_delivery = true;
    await fs.writeFile("Delivery.json",JSON.stringify(orders));
    return NextResponse.json(file,headers);
}
export async function GET(request){
    let data = "",orders = "",deliveries = "";
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    try{
        deliveries = await fs.readFile("Delivery.json","utf-8");
        send_delivery = true;
        if (send_delivery==true){return NextResponse.json({order_delivery:JSON.parse(deliveries)},{headers});}
    }
    catch(error){
        deliveries = "No Delivery Response";
        console.log("No Delivery Response:");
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