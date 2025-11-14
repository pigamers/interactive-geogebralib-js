import { useEffect, useRef } from 'react'
import './App.css'

function App() {
  const geogebraRef = useRef(null)

  useEffect(() => {
    const ggbApp = new window.GGBApplet({
      "material_id": "d7qb9tjw",
      "width": window.innerWidth - 40,
      "height": 600,
      "showToolBar": false,
      "showAlgebraInput": false,
      "showMenuBar": false,
      "enableRightClick": false,
      "enableShiftDragZoom": true,
      "showResetIcon": true,
      "enableUndoRedo": true,
      "borderColor": "#CCCCCC"
    }, true)
    
    ggbApp.inject(geogebraRef.current)
    
    // Ensure reset functionality works
    window.ggbOnInit = () => {
      window.ggbApplet.enableRightClick(false)
      window.ggbApplet.showResetIcon(true)
    }
  }, [])

  return (
    <div className="app">
      <h1>Interactive Triangle Classification Tool</h1>
      <p className="instructions">
        Drag triangles to measure their sides with the ruler, then classify them into the correct category boxes!
      </p>
      <div className="geogebra-container">
        <div ref={geogebraRef} id="ggb-element"></div>
      </div>
    </div>
  )
}

export default App
