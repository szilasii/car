import { motor } from "../app/app"
import { Response,Request } from "express"

export function startMotorForward(req:Request,res:Response) {
    motor.forward(parseFloat(req.params.performance))
    //console.log(req.params.performance)
    res.sendStatus(200)
}
export function startMotorBackward(req:Request,res:Response) {
    motor.backward(parseFloat(req.params.performance))
    res.sendStatus(200)
}
export function startMotorLeftForward(req:Request,res:Response) {
    motor.leftForward(parseFloat(req.params.performance))
    res.sendStatus(200)
}
export function startMotorLeftBackward(req:Request,res:Response) {
    motor.leftBackward(parseFloat(req.params.performance))
    res.sendStatus(200)
}
export function startMotorRightForward(req:Request,res:Response) {
    motor.rightForward(parseFloat(req.params.performance))
    res.sendStatus(200)
}
export function startMotorRightBackward(req:Request,res:Response) {
    motor.rightBackward(parseFloat(req.params.performance))
    res.sendStatus(200)
}

export function allMotorStop(req:Request,res:Response) {
    try {
        motor.stop()
        res.status(200).send("motor stop")
    }
    catch(e)
    {res.send(500).send(e)}
    return
}