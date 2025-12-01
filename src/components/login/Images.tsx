import React from 'react'

import image1 from "../../assets/images/Image 1.png"
import image2 from "../../assets/images/Image  2.jpg"
import image3 from '../../assets/images/Image  3.png'
import image4 from '../../assets/images/Image  4.png'
import image5 from '../../assets/images/Image 5.jpg'
import image6 from '../../assets/images/Image  6.png'
import image7 from '../../assets/images/Image 7.png'
import image8 from '../../assets/images/Image 8.png'
import image9 from '../../assets/images/Image 9.png'
import image10 from "../../assets/images/Image 10.png"
import image11 from '../../assets/images/Image 11.png'
import image12 from '../../assets/images/Image 12.png'
import image13 from '../../assets/images/Image 13.png'
import image14 from '../../assets/images/Image 14.png'
import image15 from '../../assets/images/Image 15.png'
import image16 from '../../assets/images/Image 16.png'
import image17 from '../../assets/images/Image 17.png'
import image18 from '../../assets/images/Image 18.png'
import image19 from '../../assets/images/Image 19.png'
import image20 from '../../assets/images/Image 20.png'
import star from '../../assets/icons/star.png'



function Body() {
    const imageAndCaption = [
        { photo: image1, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image2, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image3, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image4, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image5, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image6, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image7, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image8, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image9, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image10, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image11, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image12, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image13, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image14, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image15, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image16, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image17, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image18, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image19, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" },
        { photo: image20, text1: "Half Moon Bay, California,US", icon: star, textNum: "5.0", text2: "Beach and ocean views", text3: "22-27 Oct individal Host", price: "€1,634 total" }
    ]
    return (
        <div className='px-3'>

            {/* image mapping */}
            <div className=' mt-8 gap-2 grid grid-cols-2 md:grid-cols-4 border-black justify-items-center' >
                {
                    imageAndCaption.map((photos) => (
                        <figure className='mt-2 mb-6 w-[300px] '>
                            <img src={photos.photo} alt="image 1" className='w-[360px] h-[260px]' />

                            <figcaption>
                                <div className='items-center flex flex-col-2 justify-between'>

                                    <p className='font-bold my-2'>{photos.text1}</p>
                                    <div className='flex flex-col-2 items-center'>
                                        <img src={photos.icon} alt="" className='h-5' />
                                        <p>{photos.textNum}</p>
                                    </div>
                                </div>
                                <p>{photos.text2}</p>
                                <p>{photos.text3}</p>
                                <p className=' my-2'>{photos.price}</p>
                            </figcaption>
                        </figure>
                    ))
                }
            </div>
        </div>
    )
}

export default Body