const express = require('express');
const port = 8000;
const app = express();
const mongoose = require('mongoose'); // mongoose is a library used in Node js applications to connect to mongodb for object data modeling  to schema based modeling
app.use(express.urlencoded(extended = false));
//mongoose connection 
mongoose.connect('mongodb+srv://sowndarya:dbPASS@cluster0.wuzkg8f.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => console.log('connected to db successfully'))
    .catch((error) => console.log('error connecting to db', error));
//schema
const userschema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    }
})
//model
const User =mongoose.model('User',userschema); 

//create a post request
app.post('/user',async(req,res) =>{  //we use async for getting the data from the database with promise , without async  await cannot be used but we can use = then catch
    const Nbody = req.body;
    console.log(Nbody);
    const user = await User.create({ // we use await to wait until the promise is resolved ie  the data  is created in the database
        firstName : Nbody.firstName,
        lastName : Nbody.lastName,
        email : Nbody.email,
        gender : Nbody.gender
    })
    return res.status(201).json({mssg: "Created successfully"});
})

app.get('/user',async(req,res) =>{
    const nbody = req.body;
    const users = await User.find(); // to get all the users from the database
    return res.status(200).json({users});
})

app.get('/user/:id',async(req,res) =>{
    const idd = Number(req.params.id); // to get the id from the url
    const user = await User.findById(req.params.id);
    if(!user) return res.status(404).json({MSG:"USER not found"});
    return res.status(200).json({user});
})
app.delete('/user/:id',async(req,res) =>{
    const user = await User.findByIdAndDelete(req.params.id);
    if(!user) return res.status(404).json({MSG:"USER not found"});
    return res.status(200).json({MSG:"USER deleted successfully"}); 
})
app.patch('/user/:id',async(req,res) =>{
   //const nbody = req.body;
    const user = await User.findByIdAndUpdate(req.params.id,{firstName :"Gowri"});
    if(!user) return res.status(404).json({MSG:"USER not found"});
    return res.status(200).json({MSG:"USER updated successfully"});
})
app.listen(port, () => { console.log(`server is running on port ${port}`) });