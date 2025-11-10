import {Router} from "express"
import {startMotorForward,allMotorStop, startMotorBackward, startMotorLeftForward, startMotorLeftBackward, startMotorRightBackward, startMotorRightForward} from "./motor_model"
import { Response,Request } from "express"
const router: Router = Router()
router.get('/motor/forward/:performance',startMotorForward)
router.get('/motor/stopall',allMotorStop)
router.get('/motor/Backward/:performance',startMotorBackward)
router.get('/motor/leftForward/:performance',startMotorLeftForward)
router.get('/motor/leftBackward/:performance',startMotorLeftBackward)
router.get('/motor/rightForward/:performance',startMotorRightForward)
router.get('/motor/rightBackward/:performance',startMotorRightBackward)


export default router