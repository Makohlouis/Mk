 import { useState } from 'react'
import logo from '../assets/icons/logo.svg'
import search from '../assets/icons/search.svg'
import globe from '../assets/icons/globe.svg'
import photo from '../assets/icons/photo.svg'
import menu from '../assets/icons/menu-01.svg'


function SignLogin() {
  const [openMenu, setOpenMenu] = useState(false)
    return (
        <section className=' mx-8'>
            <nav>

              <div>
<div className='fixed top-2 mx-auto bg-white flex justify-center items-center border-2 border-gray-200 shadow-sm w-[360px] h-12 pt-3 rounded-2xl md:hidden'>
  <button className='flex items-center gap-3'>
    <img src={search} alt="Search" className='h-6 w-6'/>
<p>Start your search </p>
  </button>
</div>
              </div>

              {/* for desktop */}
              <div className='hidden md:block '>
 <div className=''>
    <img
      src={logo}
      alt="logo"
      className="fixed top-0 left-0 right-0 z-50 mt-2 "
    />
  </div>

 <div className="fixed top-0 left-2/6 right-0 w-full z-50 bg-white mt-2">
  <div className="flex items-center justify-between w-[500px] h-14 rounded-full border shadow-sm bg-white divide-x">
    {/* Anywhere */}
    <p className="flex-1 text-center text-sm md:text-base font-semibold px-4">
      Anywhere
    </p>

    {/* Any week */}
    <p className="flex-1 text-center text-sm md:text-base font-semibold px-4">
      Any week
    </p>

    {/* Add guests + search */}
    <div className="flex flex-1 items-center justify-center gap-2 px-4">
      <p className="hidden md:block text-sm">Add guests</p>
      <a
    href="https://www.google.com/maps"
    target="_blank"
    rel="noopener noreferrer"
  >
      <button className="flex items-center justify-center bg-red-500 text-white rounded-full h-6 w-6">
        <img src={search} alt="Search" className="h-10 w-10" />
      </button>
      </a>
      <p className="md:hidden text-sm">Start your search</p>
    </div>
  </div>
</div>
{/* Airbnb your home and co */}
                    <div className='fixed top-0 left-3/4 right-0 z-50 hidden md:flex items-center space-x-6 mt-3'>
                        <p className='font-bold'>Airbnb your home</p>
                        <button>
                        <img src={globe} alt="globe" onClick={() => setOpenMenu(!openMenu)}/>
                        </button>
                      
                        <div className='flex space-x-2 border-2 border-gray-400 rounded-3xl w-20 justify-around'>
                  
                            <img className='cursor-pointer' src={menu} alt="menu" onClick={() => setOpenMenu(!openMenu)}  />
                            <button >
                                <img className='cursor-pointer' src={photo} alt="login" />
                            </button>
                           
                            {openMenu && (
  <div className="absolute top-16 right-4 bg-white shadow-lg border-2 rounded-lg p-4 w-40 space-y-3 z-50">
    <button className='border-2 w-56 h-14'>
    <p className="hover:bg-gray-100 p-2 rounded border-2 cursor-pointer">Email</p>
    <p className="hover:bg-gray-100 p-2 rounded border-2 cursor-pointer">Sign-up</p>
    <p className="hover:bg-gray-100 p-2 rounded border-2 cursor-pointer">Sign-in </p>
    </button>
    <a 
      href="https://airbnb.com" 
      target="_blank" 
      className="hover:bg-gray-100 p-2 rounded block cursor-pointer"
    >
      Airbnb Link
    </a>
    <a 
      href="https://picsum.photos/300" 
      target="_blank" 
      className="hover:bg-gray-100 p-2 rounded block cursor-pointer"
    >
      Image
    </a>
  </div>
)}
                            {/* <button >
                                <img className='cursor-pointer' onClick={() => setForm(!true)}  src={photo} alt="login" />
                            </button>
                            {form && (
                                <Login/>
                            )} */}
                        </div>
                    </div>
              </div>




 
            </nav>


        </section>
    )
}

export default SignLogin 
  


