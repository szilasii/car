import express from "express"
import cors from "cors"
import bodyParser from "body-parser"
import router from "../router/router"
import motors from "../motor/motor"




const  app = express()

const motor = new motors()

import motorRouter from "../motor/router"
app.use(cors({origin:'*'}))
app.use('/',motorRouter)


export {app, motor};
