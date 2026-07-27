import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function BookDetails() {
    const pageWrapper = "px-6 pb-12 flex flex-col items-center justify-center min-h-[70vh]";
    const cardStyle = "w-full max-w-2xl p-12 bg-white/60 backdrop-blur-lg border-2 border-white rounded-3xl shadow-xl shadow-indigo-100/40 relative overflow-hidden text-center";
    const cardAccent = "absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 opacity-90";
    const titleStyle = "text-5xl font-black text-slate-800 mb-4 mt-4 drop-shadow-sm";
    const authorStyle = "text-2xl font-bold text-slate-500 mb-10";
    const badgeWrapper = "flex justify-center items-center gap-4 mb-10";
    const statusBadge = "px-6 py-3 text-sm font-bold uppercase tracking-widest rounded-xl bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-800 border border-white shadow-sm";
    const ratingBadge = "px-6 py-3 text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500 border-2 border-white/80 rounded-xl bg-white/40 shadow-sm";
    const actionContainer = "flex flex-col sm:flex-row justify-center gap-4 mt-8 pt-8 border-t border-slate-200/60";
    const backLinkStyle = "px-8 py-3.5 text-sm font-bold text-slate-700 bg-white/80 hover:bg-white border-2 border-white rounded-full shadow-sm hover:-translate-y-0.5 transition-all duration-300";
    const editLinkStyle = "px-8 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-full shadow-md hover:-translate-y-0.5 transition-all duration-300 ring-4 ring-white/60";
    const deleteLinkStyle = "px-8 py-3.5 text-sm font-bold text-white bg-slate-800 hover:bg-slate-900 rounded-full shadow-md hover:-translate-y-0.5 transition-all duration-300 ring-4 ring-white/60";

    const { id } = useParams();
    const [book, setBook] = useState(null);

    const fetchBook = async () => {
        const response = await fetch(`http://localhost:3000/api/books/${id}`);
        
        if (response.ok) {
            const data = await response.json();
            setBook(data);
        } else {
            console.log(`Server Error Occured, Server Status: ${response.status}`);
        }
    }

    useEffect(() => {
        fetchBook();
    }, [id]);

    if (!book) {
        return (
            <div className={pageWrapper}>
                <h2 className={titleStyle}>Loading Book Details...</h2>
            </div>
        );
    }

    return (
        <div className={pageWrapper}>
            <div className={cardStyle}>
                <div className={cardAccent}></div>
                
                <h1 className={titleStyle}>{book.title}</h1>
                <p className={authorStyle}>By {book.author}</p>
                
                <div className={badgeWrapper}>
                    <span className={statusBadge}>{book.status}</span>
                    
                    {book.rating && (
                        <span className={ratingBadge}>Rating: {book.rating} / 5</span>
                    )}
                </div>

                <div className={actionContainer}>
                    <Link to="/" className={backLinkStyle}>Return to Shelf</Link>
                    <Link to={`/edit/${book._id}`} className={editLinkStyle}>Update Details</Link>
                    <Link to={`/delete/${book._id}`} className={deleteLinkStyle}>Remove Book</Link>
                </div>
            </div>
        </div>
    )
}