import { Suspense } from 'react'
import { Physics } from '@react-three/rapier'
import Runner from './Runner.jsx'
import Track from './Track.jsx'
import Obstacles from './Obstacles.jsx'
import Collectibles from './Collectibles.jsx'
import HUD from './hud.jsx'
import { useGame } from './store.js'

export default function App(){
  const gameOver = useGame(s=>s.gameOver)
  return (<>
    <ambientLight intensity={0.5} />
    <directionalLight position={[6,10,6]} castShadow intensity={1.1}/>
    <Suspense>
      <Physics gravity={[0,-30,0]}>
        <Track />
        <Runner />
        <Obstacles />
        <Collectibles />
      </Physics>
    </Suspense>
    <HUD />
  </>)
}
