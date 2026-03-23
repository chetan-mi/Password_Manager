import React from 'react'

const Navbar = () => {
    return (

        <nav className='flex w-full h-16 bg-green-300 p-4 justify-between items-center text-black'>
            <div className='font-bold text-2xl'>
                Password Manager
            </div>
            <ul className='flex gap-4'>
                <li>
                    <a className='hover:font-bold' href="/">Home</a>
                </li>
                <li>
                    <a className='hover:font-bold' href="/about">About</a>

                </li>
                <li>
                    <a className='hover:font-bold' href="/contact">Contact</a>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar
