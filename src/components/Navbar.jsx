import React from 'react'

const Navbar = () => {
  return (
    <div className="flex items-center justify-between w-full gap-3 px-3 sm:px-6 py-2 rounded-full bg-transparent border border-white text-white">
      {/* Search - responsive */}
      <h1 className='text-2xl font-semibold'>Foody</h1>
  <div className="flex-1 mx-3 min-w-0">
        <input
          aria-label="Search dishes or cuisines"
          type="search"
          placeholder="Search dishes, cuisines..."
          className="w-full px-3 py-1.5 sm:py-2 rounded-full bg-white/10 text-white placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
        />
      </div>

      {/* Action button - visible on all sizes */}
      <div className="shrink-0">
        <button className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition">
          Order Now
        </button>
      </div>

    </div>
  )
}

export default Navbar