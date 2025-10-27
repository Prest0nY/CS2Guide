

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
                <div className="boxed" 
                    data-gif="https://images.steamusercontent.com/ugc/833580291834626983/6E1B84EEC97CEF6C0D630A8A150BBC049B7EC1C0/"
                    data-back-scale="0.9">
                    <h3>MP7</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/MP7.png"/>
                </div>

                <div className="boxed"
                    data-gif="https://images.steamusercontent.com/ugc/833580291834628703/652FE1FB42AA483E90201CE550710D4D36F1D637/"
                    data-back-scale="1.15">
                    <h3>UMP - 45</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/UMP-45.png"/>
                </div>

                <div className="boxed"
                    data-gif="https://i.imgur.com/jz34mwz.gif"
                    data-back-scale="1.4">
                    <h3>P90</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/P90.png"/>
                </div>

                <div className="boxed"
                    data-gif="https://images.steamusercontent.com/ugc/2431258158589550235/17E5ACF1B590834EA940479BBAD67592DD907B77/"
                    data-back-scale="1.6">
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
                <div className="boxed"
                    data-gif="https://i.imgur.com/TK9M1zs.gif"
                    data-back-scale="1.2">
                    <h3>MAC - 10</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/MAC-10.png"/>
                </div>
            </div>

            <h2>Counter - Terrorist</h2>
            <div className="equal-spacing">
                <div className="boxed"
                    data-gif="https://i.imgur.com/XqAoqKQ.gif"
                    data-back-scale="1.4">
                    <h3>MP9</h3>
                    <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/MP9.png"/>
                </div>
            </div>

        </div>
    )
}

export default SMGs;