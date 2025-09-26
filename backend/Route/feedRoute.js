const express = require('express');
const feedModel = require('../Model/feedModel');
const feedRoute = express.Router();

feedRoute.post('',async (req,res)=>{
    try {
        await feedModel.create(req.body);
        res.json({"msg":"Success"})
    } catch (error) {
        res.json({"msg":error})
    }
}) 

feedRoute.put('/:id',async (req,res)=>{
    try {
        const id = req.params.id
        await feedModel.findByIdAndUpdate(id,req.body);
        res.json({"msg":"Success"})
    } catch (error) {
        res.json({"msg":error})
    }
}) 

feedRoute.get('/u/:uid',async (req,res)=>{
    try {
        const feed = await feedModel.find({"uid":req.params.uid});
        res.json({"msg":"Success",value:feed});
    } catch (error) {
        
        res.json({"msg":error});
    }
}) 
feedRoute.delete('/:id',async (req,res)=>{
    try {
        await feedModel.findByIdAndDelete(req.params.id);
        res.json({"msg":"Success"})
    } catch (error) {
        res.json({"msg":error})
    }
}) 

feedRoute.get('',async (req,res)=>{
    try {
        const feed = await feedModel.find().populate('uid');
        res.json({"msg":"Success","value":feed})
    } catch (error) {
        res.json({"msg":error})
    }
}) 


module.exports = feedRoute;