import React from 'react'
import { NavLink } from 'react-router'

function Navbar() {
    return (
        <div>
            <ul className='flex justify-around'>
                <li className='p-[15px]'><NavLink to="/">Home</NavLink></li>
                <li className='p-[15px]'><NavLink to="about">About</NavLink></li>
                <li className='p-[15px]'><NavLink to="products" >Products</NavLink></li>
            </ul>
        </div>
    )
}

export default Navbar