import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
    const pageContainer = "px-6 pb-12";
    const emptyStateMessage = "text-xl text-slate-700 text-center mt-20 font-medium bg-white/60 py-10 px-6 rounded-3xl backdrop-blur-md max-w-2xl mx-auto shadow-sm border border-white";
    const gridContainer = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto";
    const cardStyle = "p-7 bg-white/60 backdrop-blur-lg border-2 border-white rounded-3xl shadow-xl shadow-indigo-100/40 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-300 flex flex-col relative overflow-hidden group";
    const cardAccent = "absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 opacity-90";
    const titleStyle = "text-2xl font-bold text-slate-800 mb-1 mt-2 group-hover:text-indigo-700 transition-colors duration-300";
    const authorStyle = "text-sm font-semibold text-slate-500 mb-4";
    const actionContainer = "flex gap-3 mb-6";
    const viewLinkStyle = "px-4 py-1.5 text-xs font-bold uppercase tracking-widest rounded-xl bg-blue-100/50 text-blue-800 hover:bg-blue-200 border border-white shadow-sm transition-colors";
    const statusBadge = "px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-xl bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-800 w-max mb-6 border border-white shadow-sm";
    const ratingStyle = "text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500 mt-auto border-t-2 border-white/80 pt-4";

    const [bookData, setBookData] = useState([]);

    const fetchBooks = async () => {
        const response = await fetch("http://localhost:3000/api/books");

        if (!response.ok) {
            console.log(`Server failed to fetch data , Server Status: ${response.status}`);
            return;
        }

        const fetchData = await response.json();
        setBookData(fetchData);
    }

    useEffect(() => {
        fetchBooks();
    }, [])

    return (
        <div className={pageContainer}>
            {bookData.length === 0 ? (
                <p className={emptyStateMessage}>Your shelf is empty. Time to add your first book!</p>
            ) : (
                <div className={gridContainer}>
                    {bookData.map((item) => (
                        <div key={item._id} className={cardStyle}>
                            <div className={cardAccent}></div>
                            <h2 className={titleStyle}>{item.title}</h2>
                            <p className={authorStyle}>By {item.author}</p>

                            <div className={actionContainer}>
                                <Link to={`/view/${item._id}`} className={viewLinkStyle}>See Book Details</Link>
                            </div>

                            <span className={statusBadge}>{item.status}</span>

                            {item.rating && (
                                <p className={ratingStyle}>Rating: {item.rating} / 5</p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}