import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function SprayPatterns() {
    return (
        <div>
            <nav>
                <a href="/">Home</a> |{' '}
                <a href="/spray-patterns">Spray Patterns</a> |{' '}
                <a href="/grenade-lineups">Grenade Lineups</a>
            </nav>
            <h1>Spray Patterns</h1>
            <h2>Choose a Weapon Type: </h2>
            <div style={{display: 'flex', justifyContent: 'space-around'}}>
                <h3><a href="/rifles">Rifles</a></h3>
                <h3><a href="/smgs">SMGs</a></h3>
                <h3><a href="/pistols">Pistols</a></h3>
            </div>



        </div>
    )
}

export default SprayPatterns