

function SMGs () {
    return (
        <div>
            <nav>
                <a href="/">Home</a> |{' '}
                <a href="/spray-patterns">Spray Patterns</a> |{' '}
                <a href="/grenade-lineups">Grenade Lineups</a>
            </nav>
            <h1>Spray Patterns - SMGs</h1>

            <h2>Universal</h2>
            <div className="equal-spacing">
                <div className="boxed" data-gif="https://images.steamusercontent.com/ugc/833580291834626983/6E1B84EEC97CEF6C0D630A8A150BBC049B7EC1C0/">
                    <h3>MP7</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/MP7.png"/>
                </div>
                <div className="boxed">
                    <h3>UMP - 45</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/UMP-45.png"/>
                </div>
                <div className="boxed">
                    <h3>P90</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/P90.png"/>
                </div>
                <div className="boxed">
                    <h3>PP - Bizon</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/PP-Bizon.png"/>
                </div>
                <div className="boxed">
                    <h3>MP5 - SD</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/MP5-SD.png"/>
                </div>
            </div>

            <h2>Terrorist</h2>
            <div className="equal-spacing">
                <div className="boxed">
                    <h3>MAC - 10</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/MAC-10.png"/>
                </div>
            </div>

            <h2>Counter - Terrorist</h2>
            <div className="equal-spacing">
                <div className="boxed">
                    <h3>MP9</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/MP9.png"/>
                </div>
            </div>

        </div>
    )
}

export default SMGs;