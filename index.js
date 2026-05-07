const express = require("express");
const path = require("path");
const { json } = require("stream/consumers");

const app = express();
const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

const PORT = process.env.PORT || 3000;
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static("public"));
app.set("view cache", false);
// Middleware
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.render('index')
});





const wsss = new WebSocket('wss://stream.binance.com:9443/stream?streams=btcusdt@trade'+'/solusdt@trade');


  
   wsss.on('open',(event) => {
     console.log('WebSocket connected');
   
     // Subscribe to BTC/USDT ticker updates
   
    
   })
// When connection opens

// When messages are received
var num=0;
var object=0
wss.on('connection', (ws) => {

  console.log(`A new client connected `);


ws.on('message',(message)=>{

num=JSON.parse(message.toString())

ws.data=num


})})



wsss.on('message',(event) => {
  const json = JSON.parse(event);
  
  wss.clients.forEach(function(client){
    if(client.readyState==WebSocket.OPEN && client.data){
      
  if(client.data['name']==json.data.s)
  {
  

    
    a=(client.data['position']=='long')?{'a':Number(client.data['take'])-Number(json.data.p),
      'liquidation':client.data['price']*(1-(1/client.data['leverage'])),'cost':client.data['price']/client.data['leverage']
    }:
    {'a':Number(json.data.p)-Number(client.data['take']),
      'liquidation':client.data['price']*(1+(1/client.data['leverage'])),'cost':client.data['price']/client.data['leverage']}
    client.send(JSON.stringify(a))}
  
 
  
 

}})})

wsss.on('close',()=>{
   wss.clients.forEach(client => {

    client.send('close');})
})
    
    





// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});