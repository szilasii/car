import path from "node:path";
import {app, motor} from "./app"
import dotenv from 'dotenv'
import { startMotorForward } from "../motor/motor_model";
dotenv.config()
const {PORT,HOST} = process.env
var fs = require('fs');
var http = require('http');
var https = require('https');
var privateKey  = fs.readFileSync(__dirname+'/localhost+1-key.pem', 'utf8');
var certificate = fs.readFileSync(__dirname+'/localhost+1.pem', 'utf8');

var credentials = {key: privateKey, cert: certificate};



// your express configuration here

var httpServer = http.createServer(app);
var httpsServer = https.createServer(credentials, app);
app.get("/",(req:any,res:any) => {
res.send("A car server fut")
})
console.log(HOST)
if (HOST && PORT) {
httpsServer.listen(Number(PORT), ()=>{
    console.log(`A Car szerver fut!:-) a ${HOST}:${PORT}-on`)
})}