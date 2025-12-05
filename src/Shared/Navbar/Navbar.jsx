import USER from '../../assets/user.png';
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
    const navLinks = <>
        <nav className="flex gap-4 items-center justify-center">
            <NavLink
                to="/"
                className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-[16px] font-medium ${isActive
                        ? "bg-green-500 text-white shadow-sm"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                }
            >
                Home
            </NavLink>

            <NavLink
                to="/about"
                className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-[16px] font-medium ${isActive
                        ? "bg-green-500 text-white shadow-sm"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                }
            >
                About
            </NavLink>

            <NavLink
                to="/contact"
                className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-[16px] font-medium ${isActive
                        ? "bg-green-500 text-white shadow-sm"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                }
            >
                Carrer
            </NavLink>
        </nav>

    </>
    return (
        <div className='flex flex-col md:flex-row  mt-10 w-full'>
            <div className='w-full md:w-2/3 flex items-center justify-center md:justify-end mr-0 md:mr-20 mb-4'>
                {navLinks}
            </div>
            <div className='w-full md:w-1/3'>
                <div className='flex items-center justify-center md:justify-end gap-5'>
                    <div>
                        <img src={USER} alt="" />
                    </div>
                    <div>
                        <Link><button className='bg-blue-300 dark:bg-blue-300 hover:text-white hover:bg-black border border-sky-700 text-xl font-semibold px-4 py-2 rounded-lg'>LogIn</button></Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar