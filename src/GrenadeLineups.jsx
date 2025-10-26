

function GrenadeLineups() {
    return(
        <div>
            <nav>
                <a href="/">Home</a> |{' '}
                <a href="/spray-patterns">Spray Patterns</a> |{' '}
                <a href="/grenade-lineups">Grenade Lineups</a>
            </nav>

            <h1>Grenade Lineups</h1>

            <h2>Choose A Map: </h2>

            <div className="equal-spacing" style={{paddingBottom: '30px'}}>
                <div style={{paddingRight: '20px'}}>
                    <a href="/dust2-grenades">
                    <h3>Dust 2</h3>
                    <img className="map-image-size" src="https://csmarket.gg/blog/wp-content/uploads/2024/04/Dust_II_CS-GO.webp"/>
                    </a>
                </div>


                <div style={{paddingLeft: '20px'}}>
                    <a href="/mirage-grenades">
                    <h3>Mirage</h3>
                    <img className="map-image-size" src="https://i.redd.it/knhza2p4c5ta1.jpg"/>
                    </a>
                </div>


            </div>
            <div className="equal-spacing" style={{paddingTop: '30px'}}>
                <div style={{paddingRight: '20px'}}>
                    {/* <a href="/inferno-grenades">
                    <h3>Inferno</h3>
                    <img className="map-image-size" src="https://www.hotspawn.com/wp-content/uploads/2025/06/CS2-Inferno-1125x633.jpg"/>
                    </a> */}
                    <h3>Inferno</h3>
                    <p>Coming Soon!</p>
                </div>

                <div style={{width: '400px', paddingLeft: '20px'}}>
                    <h3>Cache</h3>
                    <p>Coming Soon!</p>
                </div>

            </div>

        </div>
    )
}

export default GrenadeLineups