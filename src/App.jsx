import { Suspense, useState } from 'react'
import './App.css'
import Navber from './Components/navber/Navber'
import Hero from './MainPage/Banner/Hero'
import Player from './MainPage/Player/Player'

const fetchPlayer = async() => {
  const res = await fetch("/data.json")
  return res.json();
}

function App() {
  const playerPromise = fetchPlayer();
  const [Coin, setCoin] = useState(5000000)

  return (
    <>
      <Navber Coin={Coin} />
      <Hero />
      <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
        <Player playerPromise={playerPromise} setCoin={setCoin} Coin={Coin} />
      </Suspense>
    </>
  )
}

export default App