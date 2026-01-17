import { useGSAP } from '@gsap/react'
import React, { useContext, useRef } from 'react'
import gsap from 'gsap'
import { NavbarContext } from '../../context/NavContext'
import { Link } from 'react-router-dom'

const FullScreenNav = () => {
  const fullNavLinkRef = useRef(null)
  const fullScreenRef = useRef(null)
  const [navOpen, setNavOpen] = useContext(NavbarContext)

  function gsapAnimation() {
    const tl = gsap.timeline()
    tl.from('.stairing', {
      height: 0,
      stagger: {
        amount: -0.3
      }
    })
    tl.from(fullNavLinkRef.current, {
      opacity: 0
    })
    tl.from('.nav-item-line', {
      width: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out"
    })
    tl.from('.nav-item-text', {
      y: 100,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out"
    }, "-=0.6")
  }

  useGSAP(function () {
    if (navOpen) {
      gsap.to('.fullscreennav', {
        display: 'block'
      })
      gsapAnimation()
    }
    else {
      gsap.to('.fullscreennav', {
        display: 'none'
      })
    }
  }, [navOpen])

  const menuItems = [
    { label: 'WORK', path: '/projects' },
    { label: 'AGENCY', path: '/agents' },
    { label: 'CONTACT', path: '#' },
    { label: 'BLOG', path: '#' },
  ]

  return (
    <div ref={fullScreenRef} id='fullscreennav' className='fullscreennav hidden text-white overflow-hidden h-screen w-full z-50 fixed top-0 left-0 bg-black'>
      {/* Stairs effect */}
      <div className='h-screen w-full fixed top-0 left-0 pointer-events-none'>
        <div className='h-full w-full flex'>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-white'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-white'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>
        </div>
      </div>

      <div ref={fullNavLinkRef} className='relative h-full w-full flex flex-col bg-black'>
        {/* Top bar with Logo and Close button */}
        <div className='flex w-full items-center justify-between p-5 z-10'>
          <div className='w-36'>
            <svg className='w-full text-white' xmlns="http://www.w3.org/2000/svg" width="103" height="44" viewBox="0 0 103 44">
              <path fill="white" fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
            </svg>
          </div>
          <div onClick={() => setNavOpen(false)} className='cursor-pointer p-2 flex items-center justify-center'>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 10L30 30M30 10L10 30" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Menu Items */}
        <div className='flex-1 flex flex-col items-center justify-center overflow-y-auto'>
          <div className='w-full'>
            {menuItems.map((item, index) => (
              <div key={index} className='group relative w-full flex flex-col items-center'>
                <div className='nav-item-line w-full h-[1px] bg-white opacity-20'></div>
                <Link
                  to={item.path}
                  onClick={() => setNavOpen(false)}
                  className='nav-item-text block py-6 text-[8vw] font-bold leading-none hover:text-[#D3FD50] transition-colors duration-300'
                >
                  {item.label}
                </Link>
                {index === menuItems.length - 1 && <div className='nav-item-line w-full h-[1px] bg-white opacity-20'></div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FullScreenNav
