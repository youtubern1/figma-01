import React from 'react'

import "./Header.css"
const Header = () => {
  return (
   <div>
    <div >
        <input className='header-search' type="text"  placeholder='search hero.........'/>
    </div>
    <div className='header-boss'>
        <p>All</p>
        <p>Food</p>
        <p>Drinks</p>
        <p>Snack</p>
        <p>Packages</p>

    </div>
   </div>
  )
}

export default Header