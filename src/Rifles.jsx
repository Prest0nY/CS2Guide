

function Rifles() {
    return (
        <div className="rifles-page">
            <nav style={{fontSize: '20px', display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '20px'}}>
                <a href="/">Home</a> |{' '}
                <a href="/spray-patterns">Spray Patterns</a> |{' '}
                <a href="/grenade-lineups">Grenade Lineups</a>
            </nav>
            <h1>Spray Patterns - Rifles</h1>

            
                <h2>Terrorist</h2>
                <div className="equal-spacing">
                    <div className="boxed" data-gif="https://media.tenor.com/KWhtTDJFEyoAAAAM/cs-go-spray-ak47spray.gif">
                        <h3>AK - 47</h3>
                        <img className="gun-image-size" src = "https://cdn.esportfire-services.com/f35dd04d31d771f38adfa566b45afab3c06fc9938613b4971cdfd83245b5c881"/>
                    </div>
                    <div className="boxed" data-gif="https://i.imgur.com/ktrFt2U.gif" data-back-scale="1.2">
                        <h3>Galil AR</h3>
                        <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/Galil%20AR.png"/>
                    </div>
                    <div className="boxed" data-gif="https://i.redd.it/k81t38e2war11.gif" data-back-scale="1.2">
                        <h3>SG 553</h3>
                        <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/SG%20553.png"/>
                    </div>
                </div>

                <h2>Counter - Terrorist</h2>
                <div className="equal-spacing">
                    <div className="boxed" data-gif="https://cs.money/blog/wp-content/uploads/sites/2/2023/03/m4a4.gif">
                        <h3>M4A4</h3>
                        <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/M4A4.png"/>
                    </div>
                    <div className="boxed" data-gif="https://images.steamusercontent.com/ugc/2471993130166346158/E3F01F7119134FA50354310B302036B45D6E7716/">
                        <h3>M4A1 - S</h3>
                        <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/M4A1-S.png"/>
                    </div>
                    <div className="boxed" data-gif="https://lh6.googleusercontent.com/QcCG1Wmyb_RYF7TZSVvTJICFPzjEAldj5Xu6MYPy_AHuQbAbHoqKFHpqR4uBfULhrI32XZYt_MMHI96H6eOCC6B5_mjuoYzF8kDmN5mkrQ0wSI5Eg11VFnUslKedjrBStrW_uyQ"
                        data-back-scale="1.2"
                    >
                        <h3>FAMAS</h3>
                        <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/FAMAS.png"/>
                    </div>
                    <div className="boxed" data-gif="https://scope.gg/guides/content/images/2021/12/AUG-inhuman.gif">
                        <h3>AUG</h3>
                        <img className="gun-image-size" src="https://cdn.esportfire-services.com/items/AUG.png"/>
                    </div>
                </div>

            
        </div>
    )
}

export default Rifles;