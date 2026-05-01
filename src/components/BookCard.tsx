import { Link } from "react-router";
import type { Book } from "../pages/Books";

type Props = {
  book: Book;
};

const BookCard = ({ book: { id, title, year } }: Props) => {
  return (
    <li className="flex flex-row gap-4 items-center p-4 rounded-2xl bg-white/80 shadow-md border border-pink-200">
      <Link to={`/books/${id}`} className="font-semibold text-pink-900 flex-1">
        {id} - {title} ({year})
      </Link>

      <Link to={`/books/${id}/delete`} className="btn btn-error btn-sm">
        Sil
      </Link>

      <Link to={`/books/${id}/edit`} className="btn btn-info btn-sm">
        Düzenle
      </Link>
    </li>
  );
};

export default BookCard;