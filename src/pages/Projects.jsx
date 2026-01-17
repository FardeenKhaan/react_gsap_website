import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'

const Projects = () => {
  const projectRef = useRef(null)

  const projectsData = [
    {
      title: "Urban Architecture",
      category: "Design",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Digital Art",
      category: "Creative",
      image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?q=80&w=1972&auto=format&fit=crop"
    },
    {
      title: "Brand Identity",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1600132806608-231446b250ad?q=80&w=1971&auto=format&fit=crop"
    },
    {
      title: "Future Tech",
      category: "Editorial",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
    },
    {
      title: "Minimal Living",
      category: "Lifestyle",
      image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2067&auto=format&fit=crop"
    },
    {
      title: "Motion Graphics",
      category: "Animation",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
    }
  ]

  useGSAP(() => {
    gsap.from(".project-card", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out"
    })
  }, { scope: projectRef })

  return (
    <div ref={projectRef} className='min-h-screen w-full bg-[#111] text-white pt-32 pb-20 px-10'>
      <div className='flex flex-col items-center mb-20'>
        <h1 className='text-[10vw] font-[font2] uppercase leading-tight'>Our Projects</h1>
        <div className='h-1 w-40 bg-[#D3FD50] mt-4'></div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
        {projectsData.map((project, index) => (
          <div key={index} className='project-card group cursor-pointer'>
            <div className='relative h-[30vw] min-h-[400px] w-full overflow-hidden rounded-2xl bg-zinc-900'>
              <img
                src={project.image}
                alt={project.title}
                className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-110'
              />
              <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center'>
                <button className='px-8 py-3 bg-[#D3FD50] text-black rounded-full font-bold uppercase scale-50 group-hover:scale-100 transition-transform duration-500'>
                  View Project
                </button>
              </div>
            </div>
            <div className='mt-6 flex justify-between items-end'>
              <div>
                <h3 className='text-3xl font-[font2] uppercase'>{project.title}</h3>
                <p className='text-[#D3FD50] mt-1 uppercase text-sm tracking-wider'>{project.category}</p>
              </div>
              <div className='text-zinc-500 text-sm'>
                0{index + 1}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
