import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { MenuIcon, SearchIcon, TicketPlus, XIcon } from 'lucide-react'
import {
    useClerk,
    UserButton,
    SignedIn,
    SignedOut
} from '@clerk/clerk-react'

export default function NavBar() {
    const [isOppen, setIsOppen] = useState(false)
    const { openSignIn } = useClerk()
    const navigate = useNavigate()

    const closeMenu = () => setIsOppen(false)

    return (
        <div className='fixed top-0 left-0 z-50 w-full flex items-center 
      justify-between px-6 md:px-16 lg:px-36 py-5'>

            {/* Logo */}
            <Link to='/' className='max-md:flex-1' onClick={closeMenu}>
                <img src={assets.logo} alt='Logo' className='w-36 h-auto' />
            </Link>

            {/* Links */}
            <div
                className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg
        z-50 flex-col flex md:flex-row items-center max-md:justify-center gap-8 md:px-8 py-3 max-md:h-screen
        md:rounded-full backdrop-blur bg-black/70 md:bg-white/10 md:border border-gray-300/20 overflow-hidden
        transition-[width] duration-300 ${isOppen ? 'max-md:w-full' : 'max-md:w-0'}`}
            >
                <XIcon
                    onClick={closeMenu}
                    className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer'
                />
                <Link onClick={() => { scrollTo(0, 0); closeMenu() }} to='/'>Home</Link>
                <Link onClick={() => { scrollTo(0, 0); closeMenu() }} to='/movies'>Movies</Link>
                <Link onClick={() => { scrollTo(0, 0); closeMenu() }} to='/'>Theaters</Link>
                <Link onClick={() => { scrollTo(0, 0); closeMenu() }} to='/'>Releases</Link>
                <Link onClick={() => { scrollTo(0, 0); closeMenu() }} to='/favourits'>Favorits</Link>
            </div>
            {/* Right actions */}
            <div className='flex items-center gap-8'>
                <SearchIcon className='max-md:hidden w-6 h-6 cursor-pointer' />
                {/* Logged In */}
                <SignedIn>
                    <div className='flex items-center gap-6'>
                        <button
                            onClick={() => navigate('/my-bookings')}
                            className='flex items-center gap-2 text-sm font-medium hover:text-primary transition'
                        >
                            <TicketPlus size={18} />
                            My Bookings
                        </button>

                        <UserButton afterSignOutUrl='/' />
                    </div>
                </SignedIn>
                {/* Logged Out */}
                <SignedOut>
                    <button
                        onClick={openSignIn}
                        className='px-4 py-1 sm:px-7 sm:py-2 bg-primary
                                hover:bg-primary-dul transition rounded-full font-medium'
                    >
                        Login
                    </button>
                </SignedOut>
            </div>
            {/* Mobile menu icon */}
            <MenuIcon
                onClick={() => setIsOppen(true)}
                className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer'
            />
        </div>
    )
}
