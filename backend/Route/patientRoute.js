const express = require('express');
const patientModel = require('../Model/patientModel');
const patientRoute = express.Router();
const nodemailer = require('nodemailer');

patientRoute.get('',async (req,res)=>{
    try {
        const patient = await patientModel.find();
        res.json({"msg":"Success","value":patient})
    } catch (error) {
        res.json({"msg":error});
    }
});
patientRoute.get('/stats/:id',async(req,res)=>{
    try {
        const id = req.params.id;
        const f = await feedModel.find({"type":"Feedback","uid":id});
        const s = await feedModel.find({"type":"Suggestion","uid":id});
        const c = await feedModel.find({"type":"Complaint","uid":id});
        const a = await appModel.find({"did":id});
        const pena = await appModel.find({"status":"pending","did":id});
        const cona = await appModel.find({"status":"confirmed","did":id});
        const coma = await appModel.find({"status":"completed","did":id});
        const cana = await appModel.find({"status":"cancelled","did":id});
        const stats = {"f":f.length,"s":s.length,"c":c.length,"a":a.length,"pena":pena.length,"cona":cona.length,"coma":coma.length,"pena":pena.length,"cana":cana.length};
        res.json({"msg":"Success",value:stats});
    } catch (error) {
        res.json({"msg":error})
    }
});
patientRoute.get('/:id',async (req,res)=>{
    try {
        const id = req.params.id;
        const patient = await patientModel.findById(id);
        res.json({"msg":"Success","value":patient})
    } catch (error) {
        res.json({"msg":error});
    }
});

const sendMail = async(to,sub,msg)=>{
    try {

        let transport = nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:"banjeshpandey07@gmail.com",
                pass:"nrhzzgyewirzenxd",
            }
        });

        await transport.sendMail({
            from:"HealthNexus",
            to,
            sub,
            text:msg
        });

        console.log("Mail sended Success");
        
    } catch (error) {
        console.log("Error message:",error);
    }
}
patientRoute.post('',async (req,res)=>{
    try {
        await patientModel.create(req.body);
        sendMail(req.body.email,"Registration Success",`Welcome to HealthNexus 💊 \n Hello ${req.body.name}, \nYour Registration was Successfull \nThankYou for Joining HealthNexus......`);


        res.json({"msg":"Success"})
    } catch (error) {
        res.json({"msg":error});
    }
})

patientRoute.post('/log',async (req,res)=>{
    try {
        const {email,password} = req.body;
        const ad =await  patientModel.findOne({email});
        if(!ad){
            res.json({"msg":"Not Found"});
        }
        else{
            if(ad.password == password){
            res.json({"msg":"Success","id":ad._id});
            }
            else{
                res.json({"msg":"Something Went Wrong"});
            }
        
        }
        
    } catch (error) {
        res.json({"msg":error});
    }
    
})

patientRoute.put('/:id',async (req,res)=>{
    try {
        const id = req.params.id;
        await patientModel.findByIdAndUpdate(id,req.body);
        res.json({"msg":"Success",})
    } catch (error) {
        res.json({"msg":error});
    }
})

patientRoute.delete('/:id',async (req,res)=>{
    try {
        const id = req.params.id;
        await patientModel.findByIdAndDelete(id);
        res.json({"msg":"Success"})
    } catch (error) {
        res.json({"msg":error});
    }
})

module.exports = patientRoute;