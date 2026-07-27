import { Link } from "react-router-dom";

export default function Navbar() {
    const navContainer = "sticky top-4 z-50 max-w-6xl mx-auto px-6 mb-12";
    const navInner = "w-full bg-white/60 backdrop-blur-lg border-2 border-white rounded-full shadow-lg shadow-indigo-100/40 flex justify-between items-center px-8 py-4";
    const brandStyle = "text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 tracking-tight drop-shadow-sm";
    const linkContainer = "flex items-center gap-4";
    const homeLinkStyle = "px-6 py-2.5 text-sm font-bold text-indigo-800 bg-white/60 hover:bg-white border-2 border-white/80 rounded-full shadow-sm hover:shadow-md transition-all";
    const addLinkStyle = "px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full shadow-md shadow-purple-200/50 hover:shadow-lg transition-all ring-2 ring-white/60";

    return (
        <div className={navContainer}>
            <div className={navInner}>
                <Link to="/" className={brandStyle}>
                    ShelfSpace
                </Link>
                <div className={linkContainer}>
                    <Link to="/" className={homeLinkStyle}>
                        Home
                    </Link>
                    <Link to="/add" className={addLinkStyle}>
                        Add Book
                    </Link>
                </div>
            </div>
        </div>
    )
}