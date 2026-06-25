import React from "react";
import {
  Smartphone,
  Monitor,
  Camera,
  Headphones,
  Apple,
  Gamepad2,
} from "lucide-react";

function Categories(){
    return(
      <section className="max-w-7xl mx-auto mt-20 px-4">
         <div className="flex items-center gap-2 mb-3 ">
                <div className='w-4 h-8 bg-red-500 rounded'>
                </div>
                    <p className='text-red-500 font-semibold'>Categories</p>    
                                
            </div>
        {/* <p className="text-red-500 font-semibold">
            Categories
        </p> */}
        <h3 className="text-2xl sm:text-3xl font-bold">
             Browse by Category
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mt-8 ">
            <div className="border p-4 sm:p-6 lg:p-8 text-center hover:bg-[#DB4444] transition-all hover:text-white duration-300 cursor-pointer">
                <Smartphone className="mx-auto w-8 h-8 sm:w-10 sm:h-10"/>
                <p className="text-sm sm:text-base mt-2">Smartphones</p>
            </div>
            <div className="border p-4 sm:p-6 lg:p-8 text-center hover:bg-[#DB4444] transition-all hover:text-white duration-300 cursor-pointer ">
                <Monitor className="mx-auto w-8 h-8 sm:w-10 sm:h-10"/>
                <p className="text-sm sm:text-base mt-2">Monitors</p>
            </div>
            <div className="border p-4 sm:p-6 lg:p-8 text-center hover:bg-[#DB4444] transition-all hover:text-white duration-300 cursor-pointer">
                <Camera className="mx-auto w-8 h-8 sm:w-10 sm:h-10"/>
                <p className="text-sm sm:text-base mt-2">Cameras</p>
            </div>
            <div className="border p-4 sm:p-6 lg:p-8 text-center hover:bg-[#DB4444] transition-all hover:text-white duration-300 cursor-pointer">
                <Headphones className="mx-auto w-8 h-8 sm:w-10 sm:h-10"/>
                <p className="text-sm sm:text-base mt-2">Headphones</p>
            </div>
            <div className="border p-4 sm:p-6 lg:p-8 text-center hover:bg-[#DB4444] transition-all hover:text-white duration-300 cursor-pointer">
                <Gamepad2 className="mx-auto w-8 h-8 sm:w-10 sm:h-10"/>
                <p className="text-sm sm:text-base mt-2">Gamepads</p>
            </div>
            <div className="border p-4 sm:p-6 lg:p-8 text-center hover:bg-[#DB4444] transition-all hover:text-white duration-300 cursor-pointer">
                <Apple className="mx-auto w-8 h-8 sm:w-10 sm:h-10"/>
                <p className="text-sm sm:text-base mt-2">iPhone</p>
            </div>
        </div>
      </section>
    )
}
export default Categories;