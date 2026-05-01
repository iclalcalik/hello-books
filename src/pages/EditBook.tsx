import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { api } from "../api/api";
import type { Book } from "./Books";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    api.get<Book>(`/books/${id}`).then((res) => {
      setBook(res.data);
    });
  }, [id]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const updatedBook = Object.fromEntries(formData.entries()) as Book;

    api.put<Book>(`/books/${id}`, updatedBook).then(() => {
      navigate("/books");
    });
  };

  if (!book) {
    return <p className="p-8">Yükleniyor veya Kitap Bulunamadı...</p>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Kitap Düzenle</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm">
        <input
          name="title"
          defaultValue={book.title}
          className="input input-bordered w-full"
          required
        />

        <input
          name="year"
          defaultValue={book.year}
          className="input input-bordered w-full"
          required
        />

        <button className="btn btn-info">Güncelle</button>
      </form>
    </div>
  );
};

export default EditBook;