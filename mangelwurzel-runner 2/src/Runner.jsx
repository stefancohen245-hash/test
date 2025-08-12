import { useEffect, useRef, useMemo } from 'react'
import { RigidBody, useRapier, BallCollider, CuboidCollider } from '@react-three/rapier'
import { useKeyboardControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useGame } from './store.js'

const LANES = [-1.5, 0, 1.5]
const SPEED = 12

export default function Runner(){
  const body = useRef()
  const [sub, get] = useKeyboardControls()
  const end = useGame(s=>s.end)
  const resetFlag = useGame(s=>s.resetFlag)

  // lane index stored on ref so we can access in frame loop
  const laneRef = useRef(1)

  useEffect(() => {
    const unsub = sub((state)=> state.left || state.right || state.jump, (pressed)=>{
      const { left, right, jump } = get()
      if(left) laneRef.current = Math.max(0, laneRef.current - 1)
      if(right) laneRef.current = Math.min(LANES.length-1, laneRef.current + 1)
      if(jump) body.current?.applyImpulse({x:0,y:10,z:0}, true)
    })
    return () => unsub()
  }, [sub, get])

  // keep constant forward velocity and lerp into lane
  useFrame((_, dt)=>{
    const rb = body.current
    if(!rb) return
    const v = rb.linvel()
    rb.setLinvel({ x: 0, y: v.y, z: -SPEED }, true)
    const t = rb.translation()
    const targetX = LANES[laneRef.current]
    const nx = t.x + (targetX - t.x) * Math.min(1, dt * 12)
    rb.setTranslation({ x: nx, y: t.y, z: t.z }, true)
  })

  // reset position when game resets
  useEffect(()=>{
    body.current?.setTranslation({x:0,y:1,z:0}, true)
    body.current?.setLinvel({x:0,y:0,z:0}, true)
    laneRef.current = 1
  }, [resetFlag])

  return (
    <RigidBody ref={body} colliders={false} mass={1} position={[0,1,0]}
      onCollisionEnter={(e)=>{
        const kind = e?.other?.rigidBodyObject?.userData?.kind
        if(kind === 'obstacle') end()
      }}
      onIntersectionEnter={(e)=>{
        const kind = e?.other?.rigidBodyObject?.userData?.kind
        if(kind === 'collectible'){
          // collectibles remove themselves via a flag on the mesh
          e.other?.rigidBodyObject?.parent?.removeFromParent?.()
        }
      }}
    >
      <CuboidCollider args={[0.4,0.6,0.4]} />
      <mesh castShadow>
        <boxGeometry args={[0.8,1.2,0.8]} />
        <meshStandardMaterial color={'#ffffff'} />
      </mesh>
    </RigidBody>
  )
}
