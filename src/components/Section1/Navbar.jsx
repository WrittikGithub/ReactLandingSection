import React from 'react'

const Navbar = () => {
  return (
    <div>
        <div className="flex justify-between items-center py-8 px-18">
            <h1 className="text-2xl font-bold bg-black text-white px-6 py-2 rounded-full uppercase">Target Audience</h1>
            <button className="bg-gray-200 px-6 py-2 rounded-full uppercase tracking-widest text-xs">Digital Banking Platform</button>
        </div>
    </div>
  )
};

export default Navbar;