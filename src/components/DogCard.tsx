import { useNavigate } from "react-router";
import type { Dog } from "../types/Dog";

function DogCard({
  id,
  name,
  weightKg,
  pricePLN,
  description,
  isFavorite,
  onToggleFavorite,
}: Dog & { isFavorite: boolean; onToggleFavorite: (id: number) => void }) {
  const navigate = useNavigate();
  return (
    <div className="dog-card-wrapper">
      <div className="dog-card" onClick={() => navigate(`/dogs/${id}`)}>
        <h3>{name}</h3>
        <p>Weight: {weightKg} kg</p>
        <p>Price: {pricePLN} PLN</p>
        <p>{description}</p>
      </div>
      <button
        type="button"
        className={`favorite-button${isFavorite ? " favorite-button--active" : ""}`}
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(id)}
      >
        {isFavorite
          ? "Remove from Favorites"
          : "Add to Favorites"}
      </button>
    </div>
  );
}

export default DogCard;
