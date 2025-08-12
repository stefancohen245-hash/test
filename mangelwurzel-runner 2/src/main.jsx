import React from 'react'
import ReactDOM from 'react-dom/client'
import { Canvas } from '@react-three/fiber'
import { KeyboardControls } from '@react-three/drei'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <KeyboardControls
    map={[
      { name: 'left', keys: ['ArrowLeft','a','A']},
      { name: 'right', keys: ['ArrowRight','d','D']},
      { name: 'jump', keys: ['ArrowUp','w','W',' ']},
      { name: 'restart', keys: ['r','R']}
    ]}
  >
    <Canvas shadows camera={{ position:[0, 4, 8], fov: 60 }}>
      <color attach="background" args={['#000']} />
      <App />
    </Canvas>
  </KeyboardControls>
)
