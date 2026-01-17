import React from 'react'
import Video from '../components/home/Video'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeButtomText from '../components/home/HomeButtomText'
import Navbar from '../components/Navigation.jsx/Navbar'
import FullScreenNav from '../components/Navigation.jsx/FullScreenNav'

const Home = () => {
  return (
    <div>
      <div className='h-screen w-screen fixed'>
      <Video />
    </div>
    {/* <Navbar/>
    <FullScreenNav/> */}
    <div className='p-5 overflow-hidden h-screen w-screen justify-between relative flex flex-col'>
    <HomeHeroText />
    <HomeButtomText />
    </div>
    </div>
  )
}

export default Home
