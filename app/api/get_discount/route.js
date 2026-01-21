import { NextResponse } from "next/server";
import fs from "fs/promises";

let send_data = false,send_order = false,send_offer = false;
export async function POST(request){
    let file = await request.json();
    console.log("Discount Offer Data: ",file);
    send_offer = true;
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    await fs.writeFile("Offer.json",JSON.stringify(file));
    return NextResponse.json(file,{headers});
}
export async function GET(request){
    let offer = "";
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
    try{
        offer = await fs.readFile("Offer.json","utf-8");
        let offer_data = JSON.parse(offer);
        console.log("Offer Data JSON: ",offer_data);
        if (send_offer==true){
            return NextResponse.json(offer_data,{headers});
        }
    }
    catch(error){
        offer = "No Discount OFfer Response";
        console.log("No Discount OFfer Response:");
        return NextResponse.json({error:offer});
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