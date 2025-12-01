import React from 'react'
import logo from "../assets/icons/logo.svg"
import search from "../assets/icons/search.svg"
import globe from "../assets/icons/globe.svg"
import photo from "../assets/icons/photo.svg"
import menu from '../assets/icons/menu-01.svg'

function Logo() {
    return (
        <section className='mx-6'>
            <nav>
                <div className='m-3 flex justify-between items-center'>
                    {/* logo and first line */}
                    <div>
                        <img src={logo} alt="logo" className='hidden md:block' />
                        {/* Anywhere and co */}
                    </div>

                    <div className='grid grid-cols-3 gap-1 h-9 w-[500px] border-gray-400 border-2 rounded-3xl justify-items-center items-center mt-2'>
                        <p className='w-32 txet-2xl font-bold border-r-2 mt-1 mb-2 text-center hidden md:block'>Anywhere</p>
                        <p className='w-32 text-center txet-2xl font-bold border-r-2 mt-1 mb-2 hidden md:block '>Any week</p>
                        <div className='flex items-center md:mb-2 gap-2'>
                            <p className='mt-1 ml-1 text hidden md:block'>Add guests</p>
                            <img className='md:ml-10  h-6 w-6 md:mt-1.5' src={search} alt="Search" />
                            <p className='md:hidden'>Start your search</p>
                        </div>
                    </div>

                    {/* Airbnb your home and co */}
                    <div className='hidden md:flex items-center space-x-6'>
                        <p className='font-bold'>Airbnb your home</p>
                        <a href="https://www.airbnb.com" target='_blank'>
                        <img src={globe} alt="globe" />
                        </a>
                        <div className='flex space-x-2 border-2 border-gray-400 rounded-3xl w-20 justify-around'>
                            <a href="https://www.airbnb.com" target='_blank'>
                            <img className='' src={menu} alt="menu" />
                            </a>
                            <button >
                                <a href="https://www.google.com" target='image'>
                                <img className='cursor-pointer' src={photo} alt="login" />
                                </a>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>


        </section>
    )
}

export default Logo