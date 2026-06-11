import { NavLink } from 'react-router-dom';

export default function Navbar() {
    return (
        <>

            <nav className="navbar">
                <div className="logo"><NavLink to="/home">MyPortfolio</NavLink></div>
                <ul className="nav-links">
                    <li><NavLink className={(e) => e.isActive ? "blue" : ""} to="/home" end>Home</NavLink></li>
                    <li><NavLink className={(e) => e.isActive ? "blue" : ""} to="/skill">Skills</NavLink></li>
                    <li><NavLink className={(e) => e.isActive ? "blue" : ""} to="/contact">Contact</NavLink></li>
                </ul>
            </nav>


        </>
    )
}
