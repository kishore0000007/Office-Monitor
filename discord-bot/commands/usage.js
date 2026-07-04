const api=require("../services/api");

module.exports=async()=>{

    const {data}=await api.get("/power");

    return `⚡ Total Power Consumption

${data.totalPower} Watts`;
}