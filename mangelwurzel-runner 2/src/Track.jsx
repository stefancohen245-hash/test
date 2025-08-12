import { RigidBody } from '@react-three/rapier'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGame } from './store.js'

const SEG_LEN = 20
const SEG_NUM = 12
const SPEED = 12

export default function Track(){
  const refs = useRef([])
  const gameOver = useGame(s=>s.gameOver)

  useFrame((_, dt)=>{
    if(gameOver) return
    for(const r of refs.current){
      if(!r) continue
      const t = r.translation()
      r.setTranslation({ x: t.x, y: t.y, z: t.z + SPEED * dt }, true)
      if(t.z > SEG_LEN){
        r.setTranslation({ x: 0, y: 0, z: -SEG_LEN * SEG_NUM + t.z }, true)
      }
    }
  })

  return (
    <>
      {Array.from({length: SEG_NUM}).map((_, i)=>(
        <RigidBody key={i} type="fixed" ref={el => refs.current[i]=el} position={[0,0,-i*SEG_LEN]} colliders={false}>
          <mesh receiveShadow>
            <boxGeometry args={[6,0.2,SEG_LEN]} />
            <meshStandardMaterial color={'#222'} />
          </mesh>
          <mesh position={[-3.2,0.6,0]}>
            <boxGeometry args={[0.2,1.2,SEG_LEN]} />
            <meshStandardMaterial color={'#777'} />
          </mesh>
          <mesh position={[3.2,0.6,0]}>
            <boxGeometry args={[0.2,1.2,SEG_LEN]} />
            <meshStandardMaterial color={'#777'} />
          </mesh>
        </RigidBody>
      ))}
    </>
  )
}
