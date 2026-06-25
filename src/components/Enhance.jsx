import React from "react";

function Enhance() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-black text-white p-8 md:p-14 rounded-lg flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        
        <div className="flex flex-col items-start max-w-lg z-10 order-2 md:order-1">
          <span className="text-green-500 font-semibold text-sm tracking-wider mb-6">Categories</span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-wide mb-8">
            Enhance Your<br /> Music Experience
          </h2>
          
          <div className="flex gap-4 mb-10">
            <div className="bg-white text-black w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-md">
              <span className="text-sm font-bold leading-none">23</span>
              <span className="text-[10px] text-gray-500 font-medium">Hours</span>
            </div>
            <div className="bg-white text-black w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-md">
              <span className="text-sm font-bold leading-none">05</span>
              <span className="text-[10px] text-gray-500 font-medium">Days</span>
            </div>
            <div className="bg-white text-black w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-md">
              <span className="text-sm font-bold leading-none">59</span>
              <span className="text-[10px] text-gray-500 font-medium">Minutes</span>
            </div>
            <div className="bg-white text-black w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-md">
              <span className="text-sm font-bold leading-none">35</span>
              <span className="text-[10px] text-gray-500 font-medium">Seconds</span>
            </div>
          </div>
          
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-10 py-4 rounded-md transition-all shadow-lg hover:shadow-emerald-500/20">
            Buy Now!
          </button>
        </div>

        <div className="w-full md:w-1/2 flex justify-center items-center order-1 md:order-2 relative">
          <div className="absolute w-72 h-72 bg-gray-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <img src="/images/jbl.png" alt="JBL Speaker" className="w-full max-w-md object-contain transform hover:scale-105 transition-transform duration-300 relative z-10" />
        </div>

      </div> 
      </section>
       );
}

export default Enhance;