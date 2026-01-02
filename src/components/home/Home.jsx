import React from 'react'
import Hero from '../hero/Hero'
import PropertyType from '../propertytype/PropertyType'
import BrowserProject from '../browseproject/BrowserProject'

const Home = () => {
  return (
    <div>
      <Hero/>
      <PropertyType/>
      <BrowserProject/>
    </div>
  )
}

export default Home
