import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditBook() {
    const pageWrapper = "px-6 pb-12 flex flex-col items-center";
    const pageTitle = "text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-center mb-10 tracking-tight drop-shadow-sm";
    const formContainer = "w-full max-w-2xl p-8 bg-white/60 backdrop-blur-lg border-2 border-white rounded-3xl shadow-xl shadow-indigo-100/40 space-y-6 relative overflow-hidden";
    const formAccent = "absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 opacity-90";
    const gridGroupStyle = "grid grid-cols-1 sm:grid-cols-2 gap-6";
    const inputStyle = "w-full p-4 bg-white/50 border-2 border-white/80 rounded-2xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-200/50 focus:border-purple-400 transition-all text-slate-800 placeholder-slate-400 font-bold shadow-sm";
    const selectStyle = "w-full p-4 bg-white/50 border-2 border-white/80 rounded-2xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-200/50 focus:border-purple-400 transition-all text-slate-800 font-bold cursor-pointer shadow-sm";
    const buttonStyle = "w-full py-4 px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg font-black rounded-full shadow-lg shadow-purple-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 ring-4 ring-white/60 cursor-pointer";

    const { id } = useParams();
    const navigate = useNavigate();
    
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [status, setStatus] = useState("Want to Read");
    const [rating, setRating] = useState("");

    const fetchBook = async () => {
        const response = await fetch(`http://localhost:3000/api/books/${id}`);

        if (!response.ok) {
            console.log(`Server Failed to Load Data , Server Status: ${response.status}`);
            return;
        }

        const book = await response.json();
        setTitle(book.title);
        setAuthor(book.author);
        setStatus(book.status);
        if (book.rating) setRating(book.rating);
    }

    useEffect(() => {
        fetchBook();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const updatedBookData = {
            title: title,
            author: author,
            status: status
        }

        if (rating) updatedBookData.rating = Number(rating);

        const response = await fetch(`http://localhost:3000/api/books/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedBookData)
        });

        if (response.ok) {
            navigate("/");
        } else {
            console.log(`Server Error Occured, Server Status: ${response.status}`);
        }
    }

    return (
        <div className={pageWrapper}>
            <h1 className={pageTitle}>Edit Book</h1>

            <form onSubmit={handleSubmit} className={formContainer}>
                <div className={formAccent}></div>

                <div className={gridGroupStyle}>
                    <input 
                        type="text" 
                        placeholder="Edit Your Title" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        className={inputStyle}
                        required 
                    />
                    <input 
                        type="text" 
                        placeholder="Edit Author Name" 
                        value={author} 
                        onChange={(e) => setAuthor(e.target.value)} 
                        className={inputStyle}
                        required 
                    />
                </div>

                <div className={gridGroupStyle}>
                    <select 
                        value={status} 
                        onChange={(e) => setStatus(e.target.value)} 
                        className={selectStyle}
                        required
                    >
                        <option value="Want to Read">Want to Read</option>
                        <option value="Reading">Reading</option>
                        <option value="Finished">Finished</option>
                    </select>
                    
                    <input 
                        type="number" 
                        placeholder="Rating(1-5)" 
                        min={1} 
                        max={5} 
                        value={rating} 
                        onChange={(e) => setRating(e.target.value)} 
                        className={inputStyle}
                    />
                </div>

                <button type="submit" className={buttonStyle}>Update Book</button>
            </form>
        </div>
    )
}