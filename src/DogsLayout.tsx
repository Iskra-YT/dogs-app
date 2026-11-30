import { useState } from "react";
import { Outlet } from "react-router";

function DogsLayout() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <Outlet context={{ favorites, toggleFavorite }} />
  );
}

export default DogsLayout;