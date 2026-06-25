import React from 'react'
import { Truck,Headset,ShieldCheck } from 'lucide-react'

function Testimonial(){
    const features=[
        {
            icon:<Truck className='w-8 h-8 text-white'/>,
            title:'FREE AND FAST DELIVERY',
            description: "Free delivery for all orders over $140"
        },
        {
            icon:<Headset className='w-8 h-8 text-white'/>,
            title:"24/7 CUSTOMER SERVICE",
            description : "Friendly 24/7 customer support"
        },
        {
            icon:<ShieldCheck className='w-8 h-8 text-white'/>,
            title: "MONEY BACK GUARANTEE",
            description : "We return money within 30 days"
        }
    ]
return(
    <section className='w-full max-w-7xl mx-auto py-16 px-4'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-12 text-center'>
            {
                features.map((feature,index) => {
                    return(

                        <div key={index} className='flex flex-col items-center'>
                        <div className='w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center p-3 mb-3'>
                            <div className='w-full h-full bg-black rounded-full flex items-center justify-center '>
                                {feature.icon}
                            </div>
                        </div>
                        <h3 className='font-bold text-lg md:text-xl text-black mb-3 tracking-wide'>
                            {feature.title}
                        </h3>
                        <p className='text-gray-600 text-sm md:text-base max-w-xs'>
                            {feature.description}
                        </p>
                    </div>
                    )
                })
            }
        </div>

    </section>
)

}
export default Testimonial;