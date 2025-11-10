import { DefaultDevice, Edge } from 'opengpio';
class Motors {
   protected M1F : any
   protected M2F : any
   protected M3F : any
   protected M4F : any
   protected M1B : any
   protected M2B : any
   protected M3B : any
   protected M4B : any
   protected motorpwm1 : any
   protected motorpwm2 : any
   protected motorpwm3 : any
   protected motorpwm4 : any
   public performance : any

   public stop = () => {
    try {
        this.motorpwm1.setDutyCycle(0)
        this.motorpwm2.setDutyCycle(0)
        this.motorpwm3.setDutyCycle(0)
        this.motorpwm4.setDutyCycle(0) 
    } catch (error) {
        console.log(error)
        
    }

}

   public allMotorsSetFals = () => {
    this.M1F.value = false
    this.M2F.value = false
    this.M3F.value = false
    this.M4F.value = false
    this.M1B.value = false
    this.M2B.value = false
    this.M3B.value = false
    this.M4B.value = false 
}
    private setLeftPerformance = (performance:number) => {
        this.motorpwm1.setDutyCycle(performance)
        this.motorpwm2.setDutyCycle(performance)
    }  
    
    private setRightPerformance = (performance:number) => {
        this.motorpwm3.setDutyCycle(performance)
        this.motorpwm4.setDutyCycle(performance)
    }

    private setAllPerformance = (performance:number) => {

        this.motorpwm1.setDutyCycle(performance)
        this.motorpwm2.setDutyCycle(performance)
        this.motorpwm3.setDutyCycle(performance)
        this.motorpwm4.setDutyCycle(performance)

    } 
    public backward = (performance: number) => {
        this.M1F.value = true
        this.M2F.value = true 
        this.M3F.value = true
        this.M4F.value = true
        this.M1B.value = false
        this.M2B.value = false
        this.M3B.value = false
        this.M4B.value = false
        this.setAllPerformance(performance)
    }

    public forward = (performance: number) => {
        this.M1F.value = false
        this.M2F.value = false 
        this.M3F.value = false
        this.M4F.value = false
        this.M1B.value = true
        this.M2B.value = true
        this.M3B.value = true
        this.M4B.value = true
        this.setAllPerformance(performance)
    }

    public leftForward = (performance: number) => {
        this.M1F.value = true
        this.M2F.value = true
        this.M1B.value = false
        this.M2B.value = false
        this.setLeftPerformance(performance)
        
    }
    public rightForward = (performance: number) => {
        this.M3F.value = true
        this.M4F.value = true
        this.M3B.value = false
        this.M4B.value = false
        this.setRightPerformance(performance)
        
    }

    public rightBackward = (performance: number) => {
        this.M3F.value = false
        this.M4F.value = false
        this.M3B.value = true
        this.M4B.value = true
        this.setRightPerformance(performance)
        
    }
    public leftBackward = (performance: number) => {
        this.M1F.value = false
        this.M2F.value = false
        this.M1B.value = true
        this.M2B.value = true
        this.setLeftPerformance(performance)
        
    }



constructor () {
    this.M1F = DefaultDevice.output({ chip: 4, line: 20});
    this.M2F = DefaultDevice.output({ chip: 4, line: 23});
    this.M3F = DefaultDevice.output({ chip: 4, line: 25});
    this.M4F = DefaultDevice.output({ chip: 4, line: 26});
    this.M1B = DefaultDevice.output({ chip: 4, line: 21});
    this.M2B = DefaultDevice.output({ chip: 4, line: 22});
    this.M3B = DefaultDevice.output({ chip: 4, line: 24});
    this.M4B = DefaultDevice.output({ chip: 4, line: 27});
    this.motorpwm1 = DefaultDevice.pwm({ chip: 4, line: 0},0.1,100)
    this.motorpwm2 = DefaultDevice.pwm({ chip: 4, line: 1},0.1,100)
    this.motorpwm3 = DefaultDevice.pwm({ chip: 4, line: 12},0.1,100)
    this.motorpwm4 = DefaultDevice.pwm({ chip: 4, line: 13},0.1,100)
}

        

}

export default Motors