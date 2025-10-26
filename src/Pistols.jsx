

function Pistols () {
    return (
        <div>
            <nav>
                <a href="/">Home</a> |{' '}
                <a href="/spray-patterns">Spray Patterns</a> |{' '}
                <a href="/grenade-lineups">Grenade Lineups</a>
            </nav>

            <h1>Spray Patterns - Pistols</h1>

            <h2>Universal</h2>
            <div className="equal-spacing">
                <div className="boxed">
                    <h3>CZ75 - Auto</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/CZ75-Auto.png"/>
                </div>
                <div className="boxed">
                    <h3>Desert Eagle</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/Desert%20Eagle.png"/>
                </div>
                <div className="boxed">
                    <h3>Dual Berettas</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/Dual%20Berettas.png"/>
                </div>
                <div className="boxed">
                    <h3>R8 Revolver</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/R8%20Revolver.png"/>
                </div>
                <div className="boxed">
                    <h3>P250</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/P250.png"/>
                </div>
            </div>

            <h2>Terrorist</h2>
            <div className="equal-spacing">
                <div className="boxed">
                    <h3>Glock - 18</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/Glock-18.png"/>
                </div>
                <div className="boxed">
                    <h3>TEC - 9</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/Tec-9.png"/>
                </div>
            </div>

            <h2>Counter - Terrorist</h2>
            <div className="equal-spacing">
                <div className="boxed">
                    <h3>USP - S</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/USP-S.png"/>
                </div>
                <div className="boxed">
                    <h3>P2000</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/P2000.png"/>
                </div>
                <div className="boxed">
                    <h3>Five - SeveN</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/Five-SeveN.png"/>
                </div>
            </div>

        </div>
    )
}

export default Pistols;