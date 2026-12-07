import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      className="mt-4 rounded border px-4 py-2 underline"
      type="button"
      onClick={() => setIsFavorited((favorited) => !favorited)}
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
