import { NextResponse } from "next/server";
import fs from "fs/promises";

let list = [];
let send_data = false,send_order = false,send_delivery = false;
export async function POST(request){
    let file = await request.json();
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    list.push(file);console.log("file; ",file);
    send_order = true;
    console.log("Hello World");
    await fs.writeFile("Orders.json",JSON.stringify(list,null,2));
    return NextResponse.json(file,{headers});
}
export async function GET(request){
    let data = "",orders = "",deliveries = "";
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username"),message = searchParams.get("message");
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    try{
        orders = await fs.readFile("Orders.json","utf-8");
        send_order = true;
        const parsed_file = JSON.parse(orders);
        console.log("Orders: ",orders,"Order Sent: ",send_order);
        if (send_order==true){
            console.log("File: ",parsed_file[0].order_details.Username);
            console.log("COndition Satisfied.");
            return NextResponse.json({order_details:JSON.parse(orders)},{headers});
        }
    }
    catch(error){
        orders = "No Order Response",send_order = false;
        console.log("No Order Response:");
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