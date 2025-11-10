<template>
  <div>
    <svg ref="busstop"  @click=getPos(busstop) class="container" @touchstart="handleTouchMove" @touchmove="handleTouchMove" @touchend="handleTouchMove">
      <circle r="20vh" fill="green" cx="25vh" cy="25vh"></circle>
      <circle @mousedown="isClicki = true" @mousemove="handleMouseMove" @mouseup="isClicki = false" r="45" fill="red"
        :cx="mousePosition.x" :cy="mousePosition.y"></circle>
      <!-- <p>Hover here</p> -->
    </svg>
    <div v-if="hover">
      <h1>
        Mouse position is at {{ mousePosition.x }}
        {{ mousePosition.y }}
      </h1>
    </div>
    <!-- <pre lang="json">Acceleration: {{ text }}</pre> -->
    <p>{{ x }}</p>
    <p>{{ isClicki }}</p>
    <button @click="pause">pause</button>
    <button @click="resume">resume</button>
    <button @click="stop">stop</button>
  </div>

</template>
<script setup lang="ts">
import { useDeviceMotion } from '@vueuse/core'
import { computed, reactive, onMounted } from 'vue'
import { useIntervalFn } from '@vueuse/core'


const SERVERHOST: string = useRuntimeConfig().public.SERVERHOST
const motion = reactive(useDeviceMotion())
const mousePosition = reactive({
  x: 150,
  y: 150,
})
let hover = ref(false)
let isClicki = ref(false)
let busstop = useTemplateRef("busstop")

const getPos = (busstop:any) => {
         const left = busstop.left
         
      console.log(left)   
    }

const handleMouseMove = (event: { clientX: any; clientY: any }) => {

  if (isClicki.value == true) {console.log('ok')
    mousePosition.x = event.clientX;
    mousePosition.y = event.clientY;
    return
  }
  console.log('nem ok')
  mousePosition.x = 150;
  mousePosition.y = 150;

}
const handleTouchMove = (direction: any, event: any) => {

  mousePosition.x = direction.touches[0].clientX
  mousePosition.y = direction.touches[0].clientY

  console.log(direction, event)
}
const x = ref()
const text = computed(() =>
  JSON.stringify(motion, null, 2)

)
const { pause, resume, isActive } = useIntervalFn(async () => {
  if (motion.accelerationIncludingGravity?.x != undefined && motion.accelerationIncludingGravity?.y != undefined) {
    let gravityX = motion.accelerationIncludingGravity?.x * 3.33
    let gravityY = motion.accelerationIncludingGravity?.y * 2
    if (gravityX < 6.66) { gravityX = 6.66 }
    if (gravityX > 26.66) { gravityX = 26.66 }
    if (gravityY < -11) { gravityY = -11 }
    if (gravityY > 11) { gravityY = 11 }
    if (gravityX >= 6.66 && gravityX <= 16.66) {
      const performanceX = ((Math.round(gravityX * 100) / 100) - 6.66) / 10
      const performanceY = ((Math.round(Math.abs(gravityY) * 100) / 100) - 1) / 10
      if (gravityY < 1 && gravityY > -1) {
        await fetch(`https://${SERVERHOST}/motor/forward/${1 - performanceX}`, { method: "GET" }).then(response => console.log(response))
      }
      if (gravityY > 1) {
        await fetch(`https://${SERVERHOST}/motor/rightforward/${performanceY}`, { method: "GET" })
      }
      if (gravityY < -1) {
        await fetch(`https://${SERVERHOST}/motor/leftforward/${performanceY}`, { method: "GET" })
      }
    }


    if (gravityX > 16.66 && gravityX <= 26.66) {
      const performanceX = ((Math.round(gravityX * 100) / 100) - 16.66) / 10
      const performanceY = ((Math.round(Math.abs(gravityY) * 100) / 100) - 1) / 10
      if (gravityY < 1 && gravityY > -1) {
        await fetch(`https://${SERVERHOST}/motor/backward/${performanceX}`, { method: "GET" }).then(response => console.log(response))
      }
      if (gravityY > 1) {
        await fetch(`https://${SERVERHOST}/motor/rightbackward/${performanceY}`, { method: "GET" })
      }
      if (gravityY < -1) {
        await fetch(`https://${SERVERHOST}/motor/leftbackward/${performanceY}`, { method: "GET" })
      }
    }
  }

}, 200)



const stop = async () => {
  pause()
  await fetch(`https://${SERVERHOST}/motor/stopall`, { method: "GET" })
}
const forward = () => {
}
</script>
<style scoped>
.container {
  background-color: #1e2023;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50vh;
  width: 50vh;
}
</style>
