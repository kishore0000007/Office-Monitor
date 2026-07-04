const api=require("../services/api");

module.exports=async(roomName)=>{

    const {data}=await api.get("/devices");

    const devices=data.filter(
        d=>d.room.toLowerCase().includes(roomName.toLowerCase())
    );

    if(devices.length===0){

        return "❌ Room not found.";

    }

    let text=`🏠 **${devices[0].room}**\n\n`;

    devices.forEach(device=>{

        text+=`${device.status?"🟢":"🔴"} ${device.name}\n`;

    });

    return text;

}