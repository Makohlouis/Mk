import React from 'react'
import faceBook from "../../assets/icons/Facebook.svg"
import twitter from "../../assets/icons/Twitter.svg"
import instagram from "../../assets/icons/Instagram.svg"
import Logo from "../../assets/icons/logo.svg"

export default function LastFooter() {
  const support = ["Help centre","AirCover", "Anti-discrimination", "disabilities support", "Cancellation options", "Report neighbourhood concern"]
  const host = ["Airbnb your home", "AirCover for hosts", "Hosting resources", "Community forum", "Hosting responsibly"]
  const airBNB = ["Newsroom", "New feastures", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays"]
  return (
  <div className='' >
    <div className='sm:grid-cols md:grid grid-cols-4'>
    {/* logo / intro */}
    <div className="col-span-1">
     {/* <img src={Logo} alt="Logo" className="h-8 mb-3" /> */}

    <hr className="my-5 md:hidden" />
    </div>
    <div>
      <p className='font-bold'>Support</p>
{support.map((item) => (
  <a href="../" className='grid grid-rows' key={item}>{item}</a>
))}
<hr className='my-5 md:hidden' />
    </div>
    {/* hosting */}
    <div>
    <p className='font-bold'>Hosting</p>
{host.map((item2) =>(
  <a className='grid grid-rows' href="../" key={item2}>{item2}</a>
))}
<hr className='my-5 bg-gray-300 md:hidden ' />
    </div>
    {/* Airbnb */}
    <div>
<p className='font-bold'>Airbnb</p>
{airBNB.map((item3) => (
  <a className='grid grid-rows' href="../" key={item3}>{item3}</a>
))}
    </div>

  </div>
  {/*show map, last test and icons */}
  <div className="bottom-0 right-0 left-0 flex justify-center items-center h-34">
  <a
    href="https://www.google.com/maps"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button className=" rounded-full bg-black text-white font-bold w-30 h-12 flex justify-center items-center">
      Show map📌
    </button>
  </a>
</div>
  <div className='sm:flex-row md:flex justify-between relative space-y-3 mt-12'>
    <p>© 2023 Airbnb, Inc. <br className='md:hidden'/> • Privacy • Terms • Sitemap • UK Modern <br className='md:hidden' />Slavery Act • Company details</p>
     
    {/* social media icon */}
    <div className='sm:flex-row md:flex space-x-7 space-y-3'>
      
      <div className='flex space-x-6'>
      <button>⨂</button>
      <p>English (GB) £ GBP</p>
      </div>
  <a
    href="https://www.facebook.com"
    target="_blank"
    rel="noopener noreferrer"
  >
      <button><img src={faceBook} alt="facebook" /></button>
      </a>
      <a
    href="https://www.twitter.com"
    target="_blank"
    rel="noopener noreferrer"
  >
      <button><img src={twitter} alt="twitter" /></button>
      </a>
      <a
    href="https://www.instagram.com"
    target="_blank"
    rel="noopener noreferrer"
  >
      <button><img src={instagram} alt="instagram" /></button>
      </a>
    </div>
  </div>
   </div>
  )
}