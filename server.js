const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.use(express.static(__dirname));

app.get('/datos',(req,res)=>{
res.json({
dias:["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"],
valores:[10,20,15,30,25,18,12]
});
});

app.get('/dni/:dni', async(req,res)=>{
try{
let r=await fetch(`https://api.decolecta.com/v1/reniec/dni?numero=${req.params.dni}`);
let d=await r.json();
res.json({nombre:d.nombres+" "+d.apellidoPaterno+" "+d.apellidoMaterno});
}catch(e){res.json({nombre:"Error"})}
});

app.get('/ruc/:ruc', async(req,res)=>{
try{
let r=await fetch(`https://api.decolecta.com/v1/sunat/ruc?numero=${req.params.ruc}`);
let d=await r.json();
res.json({razon:d.razonSocial});
}catch(e){res.json({razon:"Error"})}
});

app.listen(3000,()=>console.log("Servidor en http://localhost:3000"));
