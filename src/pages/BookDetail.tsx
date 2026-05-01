import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { api } from "../api/api";
import type { Book } from "./Books";

const BookDetail = () => {
  const { id } = useParams();
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    api.get<Book>(`/books/${id}`).then((res) => {
      setBook(res.data);
    });
  }, [id]);

  if (!book) {
    return <p className="p-8">Yükleniyor veya Kitap Bulunamadı...</p>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">{book.title}</h1>
      <p className="mb-4">Yıl: {book.year}</p>

      <Link to="/books" className="btn btn-primary">
        Listeye Dön
      </Link>
    </div>
  );
};

export default BookDetail;