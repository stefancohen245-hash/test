import { useKeyboardControls } from '@react-three/drei'
import { useGame } from './store.js'

import { useEffect } from 'react'

export default function HUD(){
  const score = useGame(s=>s.score)
  const gameOver = useGame(s=>s.gameOver)
  const reset = useGame(s=>s.reset)
  const [sub, get] = useKeyboardControls()

  // R key to restart
  useEffect(()=>{
    const unsub = sub((s)=> s.restart, ()=> reset())
    return ()=>unsub()
  }, [sub, reset])

  return (<>
    <div className="title">MR. MANGELWURZEL</div>
    <div className="hud">
      <div className="score">Score: {score}</div>
      <div style={{pointerEvents:'auto'}}>
        {gameOver ? <button className="btn" onClick={reset}>Restart</button> : null}
      </div>
    </div>
    <div className="controls">Left/Right to change lanes, Up or Space to jump. R to restart.</div>
    {gameOver && (
      <div className="center">
        <h1>Game Over</h1>
        <p>You collected {score} Mangelwurzels</p>
        <button className="btn" onClick={reset}>Play again</button>
      </div>
    )}
  </>)
}
