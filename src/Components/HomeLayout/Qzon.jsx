import React from 'react'
import swimingImage from "../../assets/swimming.png"
import classImage from "../../assets/class.png"
import playImage from "../../assets/playground.png"

const Qzon = () => {
  return (
    <div className='bg-base-200 p-3'>
        <h2 className='font-bold text-2xl text-accent'>Q-zone</h2>
        <div className='flex flex-col justify-center'>
            <img src={swimingImage} alt="" />
            <img src={classImage} alt="" />
            <img src={playImage} alt="" />
        </div>
    </div>
  )
}

export default Qzon 