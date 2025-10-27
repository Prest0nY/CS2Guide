

function Dust2Grenades() {
    return (
        <div className="dust2-page">
            <nav>
                <a href="/">Home</a> |{' '}
                <a href="/spray-patterns">Spray Patterns</a> |{' '}
                <a href="/grenade-lineups">Grenade Lineups</a>
            </nav>

            {/* add dust 2 logo here */}

            <h2>Smokes</h2>

            {/* separate CT and T */}
            <div className="equal-spacing"> 

            {/* add borders in p tags for each lineup */}
                <div>
                    <h3>CT</h3>
                    <div className="equal-spacing">
                        <p className="boxed">CT Spawn to Long</p>
                        <p className="boxed">CT Spawn to Long Doors</p>
                        <p className="boxed">CT Cross Smoke</p>
                    </div>
                </div>

                <div>
                    <h3>T</h3>
                    <div>
                        <div className="equal-spacing"> 
                            <p className="boxed">T Spawn to Mid Doors</p>
                            <p className="boxed">T Spawn to X-Box</p>
                            <p className="boxed">T Spawn to Long Corner</p>
                        </div>
                            
                        
                        <div className="equal-spacing">
                            <p className="boxed">Long to CT Cross</p>
                            <p className="boxed">Top Mid to X-Box</p>
                            <p className="boxed">X-Box to CT Spawn</p>
                        </div>

                        <div className="equal-spacing">
                            <p className="boxed">T Spawn to Window</p>
                            <p className="boxed">T Spawn to B Doors</p>
                        </div>


                    </div>


                </div>
            </div>
            
            

            <h2>Flashes</h2>
            <div className="equal-spacing">

            {/* separate CT and T Flashes */}

                <div>
                    <h3>CT</h3>
                    <div>

                        <div className="equal-spacing">
                            <p className="boxed">CT Spawn to Long Corner</p>
                            <p className="boxed">A Site to Catwalk</p>
                            <p className="boxed">A Site Elbow to Long</p>
                        </div>

                        <div className="equal-spacing">
                            <p className="boxed">Short to A Ramp</p>
                            <p className="boxed">Catwalk to Lower Mid</p>
                            <p className="boxed">Green Box for B Rush</p>
                        </div>

                        <div className="equal-spacing">
                            <p className="boxed">CT Mid to B Site</p>
                        </div>
                    </div>
                </div>



                <div>
                    <h3>T</h3>
                    <div>

                        <div className="equal-spacing">
                            <p className="boxed">T Spawn to Long Corner</p>
                            <p className="boxed">Top Mid to Lower Mid</p>
                            <p className="boxed">Top Mid to CT Mid</p>
                        </div>

                        <div className="equal-spacing">
                            <p className="boxed">Catwalk to Short</p>
                            <p className="boxed">Short for A Site</p>
                            <p className="boxed">Long to A Site</p>
                        </div>

                        <div className="equal-spacing">
                            <p className="boxed">Long to Short</p>
                            <p className="boxed">B Rush Flash</p>
                            <p className="boxed">Tunnels to B Site</p>
                        </div>

                        <div className="equal-spacing">
                            <p className="boxed">B Site to CT Mid</p>
                        </div>

                    </div>
                </div>


            </div>

            


        </div>
    
    );
}

export default Dust2Grenades;