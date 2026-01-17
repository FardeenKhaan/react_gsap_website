import React from 'react'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'

import gsap from 'gsap'
import { useLocation } from 'react-router-dom'
const Stairs = (props) => {

  const currentPath = useLocation().pathname
  console.log(currentPath)

  const stairParentRef = useRef(null)
  const pageRef = useRef(null)
  useGSAP(function () {
    const tl = gsap.timeline()

    tl.to(stairParentRef.current, {
      display: 'block'
    })
    tl.from('.stair', {
      height: 0,
      duration: 2,
      stagger: {
        amount: -0.25
      }
    })
    tl.to('.stair', {
      y: '100%',
      stagger: {
        amount: -0.25
      }
    })
    tl.to(stairParentRef.current, {
      display: 'none'
    })
    tl.to('.stair', {
      y: '0%'
    })
    gsap.from(pageRef.current, {
      opacity: 0,
      delay: 1.2
    })
  }, [currentPath])
  console.log(props.children);
  return (
    <div>
      <div ref={stairParentRef} className='h-screen w-full fixed z-20 top-0' style={{ display: 'none' }}>
        <div className='h-full w-full flex fixed z-20 top-0'>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-white'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-white'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
        </div>
      </div>
      <div ref={pageRef}>
        {props.children}
      </div>
    </div>
  )
}

export default Stairs
