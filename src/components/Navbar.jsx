import { NavLink } from "react-router-dom"

const Navbar = () => {
    const linkStyle = ({ isActive }) =>
        isActive
            ? "text-blue-500 font-semibold"
            : "text-gray-700 hover:text-blue-500"

    return (
        <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600">MyApp</h1>

            <ul className="flex gap-6">
                <li>
                    <NavLink to="/home" className={linkStyle}>Home</NavLink>
                </li>
                <li>
                    <NavLink to="/product" className={linkStyle}>Product</NavLink>
                </li>
                <li>
                    <NavLink to="/jobs" className={linkStyle}>Jobs</NavLink>
                </li>
                <li>
                    <NavLink to="/about" className={linkStyle}>About</NavLink>
                </li>
                <li>
                    <NavLink to="/contact" className={linkStyle}>Contact</NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar
