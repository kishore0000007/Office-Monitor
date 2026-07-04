const api=require("../services/api");

module.exports=async()=>{

    const {data}=await api.get("/devices");

    const rooms={};

    data.forEach(device=>{

        if(!rooms[device.room]){

            rooms[device.room]={
                fan:0,
                light:0
            };

        }

        if(device.status){

            if(device.type==="fan")
                rooms[device.room].fan++;

            else
                rooms[device.room].light++;

        }

    });

    let text="🏢 **Office Status**\n\n";

    for(const room in rooms){

        text+=`**${room}**\n`;

        text+=`🌀 Fans ON : ${rooms[room].fan}\n`;

        text+=`💡 Lights ON : ${rooms[room].light}\n\n`;

    }

    return text;

}