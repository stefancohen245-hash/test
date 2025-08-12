import { RigidBody, CuboidCollider } from '@react-three/rapier'
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGame } from './store.js'

const LANES = [-1.5, 0, 1.5]
const COUNT = 24
const SPEED = 12

export default function Obstacles(){
  const gameOver = useGame(s=>s.gameOver)
  const resetFlag = useGame(s=>s.resetFlag)
  const data = useMemo(()=> Array.from({length: COUNT}).map((_, i)=>({
    x: LANES[Math.floor(Math.random()*LANES.length)],
    z: -12 - i*12 - Math.random()*8,
    h: 1 + Math.random()*1.8,
  })), [resetFlag])

  const refs = useRef([])

  useFrame((_, dt)=>{
    if(gameOver) return
    for(const r of refs.current){
      if(!r) continue
      const t = r.translation()
      r.setTranslation({ x:t.x, y:t.y, z:t.z + SPEED*dt }, true)
      if(t.z > 4){
        // recycle ahead with slight randomization
        const z = t.z - 12*COUNT - Math.random()*8
        const x = LANES[Math.floor(Math.random()*LANES.length)]
        r.setTranslation({ x, y: r.translation().y, z }, true)
      }
    }
  })

  return data.map((o, i)=>(
    <RigidBody key={i} type="fixed" ref={el => refs.current[i]=el} position={[o.x, o.h/2, o.z]} colliders={false}
      userData={{ kind: 'obstacle' }}>
      <CuboidCollider args={[0.4, o.h/2, 0.4]} />
      <mesh castShadow>
        <boxGeometry args={[0.8, o.h, 0.8]} />
        <meshStandardMaterial color={'#444'} />
      </mesh>
    </RigidBody>
  ))
}
