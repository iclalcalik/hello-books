import { useEffect, useState } from "react";
import { api } from "../api/api";
import BookCard from "../components/BookCard";

export type Book = {
  id: string;
  title: string;
  year?: string;
};

const Books = () => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    api.get<Book[]>("/books").then((res) => {
      setBooks(res.data);
    });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Kitaplar</h1>

      <ul className="flex flex-col gap-3">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </ul>
    </div>
  );
};

export default Books;