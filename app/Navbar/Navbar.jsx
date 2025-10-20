"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation';


import React, { useState } from 'react'

// const  links=[
//   {linkPath:'/',linkName:'الرئيسية'},
//   {linkPath:'/حول فولتستاك',linkName:'حول فولتستاك'},
//   {linkPath:'/المنتجات',linkName:'المنتجات'},
//   {linkPath:'/التواصل',linkName:'التواصل'},
// ]
export default function Navbar() {
  const pathname = usePathname ();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>

        

<nav className="bg-[#d0ddfd]    rounded-lg w-[90%] mx-auto z-20 top-0 start-0 ">
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    <Link href={"/"}>  
      
      <img src="./Speed flow.png" className='w-50' alt="" />

    
    </Link>
    <div className=" flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
      <button  type="button" className="hidden  md:flex text-white bg-[#537FE7] hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-3xl text-sm px-5 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 cursor-pointer">احجز اجماعات الان</button>
      <button onClick={() => setIsOpen(!isOpen)} data-collapse-toggle="navbar-sticky" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-sticky" aria-expanded="false">
        <span className="sr-only">Open main menu</span>
        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h15M1 7h15M1 13h15" />
        </svg>
      </button>
    </div>
    <div className={`items-center justify-between  w-full md:flex md:w-auto md:order-1 ${isOpen?"block":"hidden"}`} id="navbar-sticky">
      <ul className="flex  flex-col p-4 md:p-0 mt-4 font-medium md:bg-transparent bg-white rounded-lg  md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0   ">
        <li>
          <Link  href="/" className={pathname==='/'?'font-bold text-black ':'text-gray-500 ' } aria-current="page">الرئيسية</Link >
          <div className= 'md:hidden  border-[1px] border-gray-300 mt-1'></div>
        </li>
        <li>
          <Link href={"/ourprojects"} className={pathname==='/ourprojects'?'font-bold text-black':'text-gray-500' }  > مشاريعنا</Link>
          <div className= 'md:hidden border-[1px] border-gray-300 mt-1'></div>
        </li>
        
        <li className='lg:mx-6'>
          <a href="/contactus" className={pathname==='/contactus'?'font-bold text-black':'text-gray-500 ' }>تواصل معنا</a>
          <div className= 'md:hidden border-[1px] border-gray-300 mt-1'></div>
        </li>
      </ul>
    </div>
  </div>
</nav>









































    </div>
  )
}
