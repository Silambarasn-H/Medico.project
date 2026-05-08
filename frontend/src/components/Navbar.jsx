import React, { useContext, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { LucideMenu, LucideX, LucideUser, LucideLogOut, LucideLayoutDashboard } from 'lucide-react'

const Navbar = () => {
  const navigate = useNavigate()
  const { token, setToken, userData } = useContext(AppContext)
  const [showMenu, setShowMenu] = useState(false)

  const logout = () => {
    setToken('')
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
      <div onClick={() => navigate('/')} className='flex items-center gap-2 cursor-pointer'>
        <span className='text-2xl font-bold text-primary'>Medi<span className='text-dark'>Connect</span></span>
      </div>

      <ul className='hidden md:flex items-start gap-5 font-medium'>
        <NavLink to='/'><li className='py-1'>HOME</li><hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' /></NavLink>
        <NavLink to='/doctors'><li className='py-1'>ALL DOCTORS</li><hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' /></NavLink>
        <NavLink to='/about'><li className='py-1'>ABOUT</li><hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' /></NavLink>
        <NavLink to='/contact'><li className='py-1'>CONTACT</li><hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden' /></NavLink>
      </ul>

      <div className='flex items-center gap-4'>
        {
          token && userData
            ? <div className='flex items-center gap-2 cursor-pointer group relative'>
              <img className='w-8 rounded-full' src={userData.image} alt="" />
              <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 shadow-xl'>
                  <p onClick={() => navigate('/my-profile')} className='hover:text-black cursor-pointer flex items-center gap-2'><LucideUser size={18}/> My Profile</p>
                  <p onClick={() => navigate('/my-appointments')} className='hover:text-black cursor-pointer flex items-center gap-2'><LucideLayoutDashboard size={18}/> My Appointments</p>
                  <p onClick={logout} className='hover:text-black cursor-pointer flex items-center gap-2 text-red-500'><LucideLogOut size={18}/> Logout</p>
                </div>
              </div>
            </div>
            : <button onClick={() => navigate('/login')} className='bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block'>Create account</button>
        }
        <LucideMenu onClick={() => setShowMenu(true)} className='w-6 md:hidden' />

        {/* Mobile Menu */}
        <div className={`${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
          <div className='flex items-center justify-between px-5 py-6'>
            <span className='text-2xl font-bold text-primary'>MediConnect</span>
            <LucideX className='w-7' onClick={() => setShowMenu(false)} />
          </div>
          <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
            <NavLink onClick={() => setShowMenu(false)} to='/'><p className='px-4 py-2 rounded inline-block'>HOME</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/doctors'><p className='px-4 py-2 rounded inline-block'>ALL DOCTORS</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about'><p className='px-4 py-2 rounded inline-block'>ABOUT</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact'><p className='px-4 py-2 rounded inline-block'>CONTACT</p></NavLink>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Navbar
