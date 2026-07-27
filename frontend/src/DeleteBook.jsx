import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function DeleteBook() {
    const pageWrapper = "px-6 pb-12 flex flex-col items-center justify-center min-h-[50vh]";
    const messageStyle = "text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-600 drop-shadow-sm";

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const deleteBook = async () => {
            const response = await fetch(`http://localhost:3000/api/books/${id}`, { method: "DELETE" });

            if (response.ok) navigate("/");
            else console.log(`Server Crashed , Server Status: ${response.status}`);
        }

        deleteBook();
    }, [id, navigate]);

    return (
        <div className={pageWrapper}>
            <h1 className={messageStyle}>Deleting Your Book...</h1>
        </div>
    )
}