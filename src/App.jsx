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
  
  const [Coin, setCoin] = useState(99999999999999)

  return (
    <>
      <Navber Coin = {Coin}></Navber>
      <Hero></Hero>
      <Suspense fallback = {<span className="loading loading-dots loading-xl"></span>}>
      <Player playerPromise={playerPromise} setCoin = {setCoin}></Player>
      </Suspense>
    </>
  )
}

export default App
