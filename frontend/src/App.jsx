import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import AddBook from "./AddBook";
import EditBook from "./EditBook";
import Navbar from "./Navbar";
import DeleteBook from "./DeleteBook";
import BookDetails from "./BookDetails";

export default function App() {
    const appWrapper = "font-sans antialiased text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100";

    return (
        <div className={appWrapper}>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/add" element={<AddBook />} />
                    <Route path="/edit/:id" element={<EditBook />} />
                    <Route path="/delete/:id" element={<DeleteBook />} />
                    <Route path="/view/:id" element={<BookDetails />} />
                </Routes>
            </BrowserRouter>
        </div>
    )
}