import React from 'react'
import Section from './Section'

const Home = ({data}) => {
  // console.log(data)
  return (
    <div><Section name={data}/></div>
  )
}

export default Home