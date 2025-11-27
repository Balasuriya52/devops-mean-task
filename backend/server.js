require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/crud_db';

mongoose.connect(MONGO_URI, {useNewUrlParser:true, useUnifiedTopology:true})
  .then(()=> console.log('Connected to MongoDB'))
  .catch(err=> console.error('Mongo connection error', err));

const ItemSchema = new mongoose.Schema({
  name: {type:String, required:true},
}, {timestamps:true});

const Item = mongoose.model('Item', ItemSchema);

app.get('/api/health', (req,res)=> res.json({status:'ok'}));

app.get('/api/items', async (req,res)=>{
  const items = await Item.find().sort('-createdAt').lean();
  res.json(items);
});

app.post('/api/items', async (req,res)=>{
  const {name} = req.body;
  if(!name) return res.status(400).json({error:'name required'});
  const it = new Item({name});
  await it.save();
  res.status(201).json(it);
});

app.delete('/api/items/:id', async (req,res)=>{
  try{
    await Item.findByIdAndDelete(req.params.id);
    res.status(204).end();
  }catch(e){
    res.status(400).json({error:'invalid id'});
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server started on',PORT));
