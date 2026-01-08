import { Link } from "react-router-dom";

const Navigation = () => {
    return (
        <nav>
            <ul className="mx-auto flex gap-6 bg-gray-800 p-4">
                <li>
                    <Link to="/" className="text-white hover:text-gray-300">
                        Home
                    </Link>
                </li>
                <li>
                    <Link to="/about" className="text-white hover:text-gray-300">
                        About
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navigation;
