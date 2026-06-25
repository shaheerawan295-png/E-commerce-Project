import React from 'react';
function NewArrival(){

    return(
        <section className='max-w-7xl mx-auto px-4 py-12'>
            <div className="flex items-center gap-2 mb-3 ">
                <div className='w-4 h-8 bg-red-500 rounded'>
                </div>
                    <p className='text-red-500 font-semibold'>Featured</p>    
                                
            </div>
            <h2 className='text-3xl font-bold mb-8'>New Arrival</h2>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                <div className='relative bg-black rounded overflow-hidden min-h-[600px]'>
                    <img src='/images/ps5.png' className='w-full h-full object-contain' alt='PS-5 Image '/>
                    <div className='absolute bottom-8 left-8 text-white'>
                    <h3 className='text-3xl font-semibold mb-2'>PlayStation 5</h3>
                    <p className='text-sm text-gray-400 mb-4 max-w-[250px]'> Black and White version of the PS5 coming out on sale.</p>
                    <button className='border-b border-white'>Shop Now</button>
                </div>
                </div>
                <div className='grid grid-rows-2 gap-6'>
                <div className='relative bg-black rounded overflow-hidden min-h-[200px]'>
                    <img src='/images/women.png' alt="Women section" className='w-full h-full object-contain'/>
                    <div className='absolute bottom-8 left-8 text-white'>
                        <h3 className='text-3xl font-semibold mb-2'>Women's Collection</h3>
                        <p className='text-sm text-gray-300 mb-4 '>Featured woman collections that give you another vibe.</p>
                        <button className='border-b border-white'>Shop Now</button>
                    </div>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                    <div className='relative bg-black rounded overflow-hidden min-h-[200px]'>
                        <img src='/images/speaker.png' alt='speaker image' className='h-full w-full object-contain'/>
                        <div className='absolute bottom-8 left-8 text-white'>
                            <h3 className='text-2xl font-semibold mb-2'>Speakers</h3>
                            <p className='text-sm text-gray-300 mb-4'>Amazon wireless speakers</p>
                            <button className='border-b border-white'>Shop Now</button>
                        </div>
                    </div>
                    <div className='relative bg-black rounded overflow-hidden min-h-[200px]'>
                        <img src='/images/men.png' alt='speaker image' className='h-full w-full object-contain'/>
                        <div className='absolute bottom-8 left-8 text-white'>
                            <h3 className='text-2xl font-semibold mb-2'>Perfume</h3>
                            <p className='text-sm text-gray-300 mb-4'>GUCCI INTENSE OUD EDP</p>
                            <button className='border-b border-white'>Shop Now</button>
                        </div>
                    </div>
                </div>
                
            </div>
                
            </div>
            

        </section>
    )
}
export default NewArrival;