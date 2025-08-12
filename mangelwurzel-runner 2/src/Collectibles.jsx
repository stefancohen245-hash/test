import { RigidBody, BallCollider } from '@react-three/rapier'
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGame } from './store.js'

const LANES = [-1.5, 0, 1.5]
const COUNT = 60
const SPEED = 12

export default function Collectibles(){
  const add = useGame(s=>s.add)
  const gameOver = useGame(s=>s.gameOver)
  const resetFlag = useGame(s=>s.resetFlag)
  const data = useMemo(()=> Array.from({length: COUNT}).map((_, i)=>({
    x: LANES[Math.floor(Math.random()*LANES.length)],
    z: -6 - i*8 - Math.random()*6,
  })), [resetFlag])

  const refs = useRef([])

  useFrame((_, dt)=>{
    if(gameOver) return
    for(const r of refs.current){
      if(!r || !r.alive) continue
      const t = r.rigid.translation()
      r.rigid.setTranslation({ x:t.x, y:t.y, z:t.z + SPEED*dt }, true)
      if(t.z > 2){
        const z = t.z - 8*COUNT - Math.random()*6
        const x = LANES[Math.floor(Math.random()*LANES.length)]
        r.rigid.setTranslation({ x, y: t.y, z }, true)
        r.alive = true
        r.mesh.visible = true
      }
    }
  })

  return data.map((c, i)=>(
    <Collectible key={i} x={c.x} z={c.z} add={add} refStore={refs} index={i} />
  ))
}

function Collectible({ x, z, add, refStore, index }){
  const ref = useRef()
  const meshRef = useRef()
  // expose both rb and mesh and alive flag to parent list
  const setRef = (el)=>{
    if(!el) return
    ref.current = el
    refStore.current[index] = { rigid: el, mesh: meshRef.current, alive: true }
  }
  return (
    <RigidBody type="fixed" ref={setRef} position={[x, 1, z]} colliders={false} userData={{ kind: 'collectible' }}
      onIntersectionEnter={(e)=>{
        // runner is the one with intersection events, but handle here as well
        if(meshRef.current?.visible){
          meshRef.current.visible = false
          refStore.current[index].alive = false
          add(1)
        }
      }}
    >
      <BallCollider args={[0.45]} sensor />
      <mesh ref={meshRef} castShadow>
        <icosahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color={'#fff'} />
      </mesh>
    </RigidBody>
  )
}
