import { useNavigate } from "react-router";
import { api } from "../api/api";
import type { Book } from "./Books";

const AddBook = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const formBook = Object.fromEntries(formData.entries()) as Book;

    const allBooksRes = await api.get<Book[]>("/books");

    const sameBook = allBooksRes.data.find(
      (book) => book.title.toLowerCase() === formBook.title.toLowerCase()
    );

    if (sameBook) {
      alert(formBook.title + " zaten var");
      return;
    }

    const maxId = allBooksRes.data.reduce((max, book) => {
      const numericId = Number(book.id);
      return numericId > max ? numericId : max;
    }, 0);

    const newBook: Book = {
      id: String(maxId + 1),
      title: formBook.title,
      year: formBook.year,
    };

    await api.post<Book>("/books", newBook);

    navigate("/books");
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Yeni Kitap Ekle</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm">
        <input
          name="title"
          placeholder="Kitap adı"
          className="input input-bordered w-full"
          required
        />

        <input
          name="year"
          placeholder="Yıl"
          className="input input-bordered w-full"
          required
        />

        <button className="btn btn-success">Kaydet</button>
      </form>
    </div>
  );
};

export default AddBook;