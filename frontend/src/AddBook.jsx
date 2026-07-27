import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
    const pageWrapper = "px-6 pb-12 flex flex-col items-center";
    const formContainer = "w-full max-w-2xl p-8 bg-white/60 backdrop-blur-lg border-2 border-white rounded-3xl shadow-xl shadow-indigo-100/40 space-y-6 relative overflow-hidden";
    const formAccent = "absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 opacity-90";
    const gridGroupStyle = "grid grid-cols-1 sm:grid-cols-2 gap-6";
    const inputStyle = "w-full p-4 bg-white/50 border-2 border-white/80 rounded-2xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-200/50 focus:border-purple-400 transition-all text-slate-800 placeholder-slate-400 font-bold shadow-sm";
    const selectStyle = "w-full p-4 bg-white/50 border-2 border-white/80 rounded-2xl focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-200/50 focus:border-purple-400 transition-all text-slate-800 font-bold cursor-pointer shadow-sm";
    const buttonStyle = "w-full py-4 px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg font-black rounded-full shadow-lg shadow-purple-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 ring-4 ring-white/60 cursor-pointer";

    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [status, setStatus] = useState("Want to Read");
    const [rating, setRating] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newBook = {
            title: title,
            author: author,
            status: status
        }

        if (rating) newBook.rating = Number(rating);

        const response = await fetch("http://localhost:3000/api/books", {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(newBook)
        });

        if (response.ok) {
            navigate("/");
        }
        else console.log(`Some Error Occured , Server Status: ${response.status}`);
    }

    return (
        <div className={pageWrapper}>
            <form onSubmit={handleSubmit} className={formContainer}>
                <div className={formAccent}></div>
                
                <div className={gridGroupStyle}>
                    <input 
                        type="text" 
                        placeholder="Title of Book" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        className={inputStyle}
                        required 
                    />
                    <input 
                        type="text" 
                        placeholder="Author of Book" 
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
                        placeholder="Rating (1-5)" 
                        min={1} 
                        max={5} 
                        value={rating} 
                        onChange={(e) => setRating(e.target.value)} 
                        className={inputStyle}
                    />
                </div>

                <button type="submit" className={buttonStyle}>Add Your Book</button>
            </form>
        </div>
    )
}