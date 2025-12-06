import React from 'react'
import HeroSection from "../../Components/HeroSection/HeroSection"

const Home = ({userSessionToken }) => {
  return (
    <div className="home">
        <HeroSection uuid={userSessionToken}/>
    </div>
  )
}

export default Home