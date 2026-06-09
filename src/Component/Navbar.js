import { NavLink } from 'react-router-dom';

export default function Navbar() {
    return (
        <>

            <nav className="navbar">
                <div className="logo">MyPortfolio</div>
                <ul className="nav-links">
                    <li><NavLink to="/home">Home</NavLink></li>
                    <li><NavLink to="/skill">Skills</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
                </ul>
            </nav>


        </>
    )
}
