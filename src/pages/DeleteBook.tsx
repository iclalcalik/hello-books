import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { api } from "../api/api";
import type { Book } from "./Books";

const DeleteBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    api.get<Book>(`/books/${id}`).then((res) => {
      setBook(res.data);
    });
  }, [id]);

  const handleDelete = () => {
    api.delete(`/books/${id}`).then(() => {
      navigate("/books");
    });
  };

  if (!book) {
    return <p className="p-8">Yükleniyor veya Kitap Bulunamadı...</p>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Kitap Sil</h1>

      <p className="mb-4">
        <strong>{book.title}</strong> silinecek, emin misiniz?
      </p>

      <div className="flex gap-3">
        <button onClick={handleDelete} className="btn btn-error">
          Evet, Sil
        </button>

        <Link to="/books" className="btn btn-neutral">
          Hayır, Listeye Dön
        </Link>
      </div>
    </div>
  );
};

export default DeleteBook;