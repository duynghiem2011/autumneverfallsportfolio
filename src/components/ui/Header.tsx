// import { cn } from '@/utils'
import { useState } from 'react'
import { FaBars } from 'react-icons/fa'
// import { IoCloseSharp } from 'react-icons/io5'
// import { Link } from 'react-router-dom'

const Header = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="container bg-light/85 dark:bg-dark/85 backdrop-blur-[20px] flex items-center justify-between py-2 lg:p-0">
        <div className="flex items-center gap-10 md:gap-16">
          {/* <Link to="/">
            <img src="/img/logo/logo.png" className="w-20 h-20" />
          </Link> */}
          {/* <div className="hidden md:flex items-center gap-4">
            <Link
              to="https://www.instagram.com/kq_customs"
              target="_blank"
              className="flex items-center "
            >
              <span className="text-xl text-dark font-medium hover:text-orange-400 transition-all duration-150 ease-in-out">
                Communication Management
              </span>
            </Link>
          </div> */}
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          <FaBars size={24} />
        </button>
      </div>

      {/* mobile bar */}

      {/* <div
        className={cn(
          'hidden',
          open && 'block w-full h-full fixed inset-0 z-20 bg-dark/80',
        )}
        onClick={() => setOpen(false)}
      />
      <div
        className={cn(
          'fixed z-30 top-0 right-0 translate-x-full  w-full xs:max-w-[400px] h-full md:hidden bg-light transition-all duration-300 ease-in-out p-4 border border-dark/60',
          open && 'translate-x-0',
        )}
      >
        <div
          className="flex items-center justify-end cursor-pointer"
          onClick={() => setOpen(false)}
        >
          <IoCloseSharp size={30} />
        </div>
        <div className="mt-4 flex flex-col gap-4">
          <Link to="https://www.instagram.com/kq_customs" target="_blank">
            <span className="text-xl text-dark font-medium hover:text-orange-400 transition-all duration-150 ease-in-out">
              Communication Management
            </span>
          </Link>
        </div>
      </div> */}
    </>
  )
}

export default Header
