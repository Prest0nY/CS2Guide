function Home() {
  return (
    <div>
      <h1>CS2 Guide</h1>
      <div>
        <h2>Welcome — pick a section from the navigation.</h2>
      </div>

      <div style={{display: 'flex', justifyContent: 'space-around'}}>
        <h2><a href="/spray-patterns">Spray Patterns</a></h2>
        <h2><a href="/grenade-lineups">Grenade Lineups</a></h2>
      </div>
    </div>
  )
}

export default Home
