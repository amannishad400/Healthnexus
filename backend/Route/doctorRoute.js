const express = require('express');
const doctorModel = require('../Model/doctorModel');
const feedModel = require('../Model/feedModel');
const appModel = require('../Model/appModel');
const doctorRoute = express.Router();
doctorRoute.get('',async(req,res)=>{
    try {
        const doc = await doctorModel.find();
        res.json({"msg":"Success","value":doc});
    } catch (error) {
        res.json({"msg":error});
    }
})

doctorRoute.get('/stats/:id',async(req,res)=>{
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
})
doctorRoute.get("/search", async (req, res) => {
  try {
    const q = req.query.q || ""; // user input
    const doctors = await doctorModel.find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { spe: { $regex: q, $options: "i" } } // 'spe' = speciality
      ],
    });

    res.json({ msg: "Success", value: doctors });
  } catch (error) {
    res.json({ msg: "Error", error });
  }
})
doctorRoute.get('/:id',async (req,res)=>{
    try {
        const id = req.params.id;
        const doc = await doctorModel.findById(id);
        return res.json({"msg":"Success","value":doc})
    } catch (error) {
        return res.json({"msg":error})
    }
})
doctorRoute.post('',async(req,res)=>{
    try {
        await doctorModel.create(req.body);
        res.json({"msg":"Success"})
        
    } catch (error) {
        res.json({"msg":error})
    }
})

doctorRoute.post('/log',async (req,res)=>{
    try {
        const {email,password} = req.body;
        const ad =await  doctorModel.findOne({email});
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

doctorRoute.put('/:id',async (req,res)=>{
    try {
        const id = req.params.id;
        await doctorModel.findByIdAndUpdate(id,req.body);
        res.json({"msg":"Success"})
    } catch (error) {
        res.json({"msg":error})
    }
})
doctorRoute.delete('/:id',async (req,res)=>{
    try {
        const id = req.params.id;
        await doctorModel.findByIdAndDelete(id);
        res.json({"msg":"Success"})
    } catch (error) {
        res.json({"msg":error});
    }
})

module.exports = doctorRoute;