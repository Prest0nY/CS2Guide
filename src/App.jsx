import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SprayPatterns from "./SprayPatterns";
import GrenadeLineups from "./GrenadeLineups";
import Home from './Home'
import Rifles from "./Rifles";
import SMGs from "./SMGs";
import Pistols from "./Pistols";
import Dust2Grenades from "./Dust2Grenades";
import MirageGrenades from "./MirageGrenades";
import InfernoGrenades from "./InfernoGrenades";
import './App.css'

function App() {
  
  return (
    <Router>
      <div>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/spray-patterns" element={<SprayPatterns />} />
            <Route path="/grenade-lineups" element={<GrenadeLineups />} />
            <Route path="/rifles" element={<Rifles />} />
            <Route path="/smgs" element={<SMGs />} />
            <Route path="/pistols" element={<Pistols />} />
            <Route path="/dust2-grenades" element={<Dust2Grenades />} />
            <Route path="/mirage-grenades" element={<MirageGrenades />} />
            <Route path="/inferno-grenades" element={<InfernoGrenades />} />
          </Routes>
        </main>
      </div>
    </Router>
    
  )
}

export default App