import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useRef } from 'react'

const agency = () => {
  gsap.registerPlugin(ScrollTrigger)
  const ImageDevRef = useRef(null)
  const ImageRef = useRef(null)
  const ImageArray = [
    'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7',
    'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
    'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
    'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
    'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7',
    'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
    'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
    'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
  ]
  useGSAP(function () {
    gsap.to(ImageDevRef.current, {

      scrollTrigger: {
        trigger: ImageDevRef.current,
        markers: true,
        start: 'top 27%',
        end: 'top -75%',
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        srube: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: function (elem) {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * ImageArray.length)

          }
          else {
            imageIndex = ImageArray.length - 1
          }
          // console.log(Math.floor(elem.progress * Image.length));
          // console.log(imageIndex.current.src);
          ImageRef.current.src = ImageArray[imageIndex]
        }
      }
    })
  })
  return (
    <div>
      <div className='section-1 relative py-1'>
        <div ref={ImageDevRef} className='h-[20vw] w-[15vw] absolute top-60 left-90 rounded-3xl overflow-hidden'>
          <img ref={ImageRef} className='h-screen object-cover' src="https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6" alt="" />
        </div>
        <div className='font-[font2]'>
          <div className='relative mt-[55vh]'>
            <h1 className='text-[19vw] uppercase leading-[18vw] text-center'>SEVEN7Y <br />
              TWO</h1>
          </div>
          <div className='pl-[40%] mt-20'>
            <p className='text-6xl '>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
          </div>
        </div>
      </div>
      <div className='section-2 h-screen'></div>
    </div>
  )
}

export default agency
