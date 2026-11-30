import { useState } from "react";
import { useSearchParams, useOutletContext } from "react-router";
import SortTypes, { type SortTypes as SortType } from "../types/SortTypes";
import FilterTypes, {
  type FilterTypes as FilterType,
} from "../types/FilterTypes";
import DogData from "../data/dogs.json";
import DogCard from "../components/DogCard";

function Dogs() {
  const { favorites, toggleFavorite } = useOutletContext<{
    favorites: number[];
    toggleFavorite: (id: number) => void;
  }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortType, setSortType] = useState<SortType>(
    (searchParams.get("sort") as SortType) ?? SortTypes.DEFAULT,
  );
  const [filterType, setFilterType] = useState<FilterType>(
    (searchParams.get("filter") as FilterType) ?? FilterTypes.NONE,
  );

  const updateSearchParams = (sort: SortType, filter: FilterType) => {
    setSearchParams({
      sort,
      size: filter,
    });

    setSortType(sort);
    setFilterType(filter);
  };

  const filteredDogs = DogData.filter((dog) =>
    dog.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )
    .sort((a, b) => {
      switch (sortType) {
        case SortTypes.NAME_ASC:
          return a.name.localeCompare(b.name);
        case SortTypes.PRICE_ASC:
          return a.pricePLN - b.pricePLN;
        case SortTypes.PRICE_DESC:
          return b.pricePLN - a.pricePLN;
        default:
          return 0;
      }
    })
    .filter((dog) => {
      switch (filterType) {
        case FilterTypes.SMALL:
          return dog.weightKg > 0 && dog.weightKg <= 5;
        case FilterTypes.MEDIUM:
          return dog.weightKg > 5 && dog.weightKg <= 10;
        case FilterTypes.BIG:
          return dog.weightKg > 10;
        default:
          return true;
      }
    });

  return (
    <>
      <div className="toolbar">
        <input
          type="text"
          placeholder="Search for a dog..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <select
          value={sortType}
          onChange={(e) =>
            updateSearchParams(e.target.value as SortType, filterType)
          }
        >
          {Object.values(SortTypes).map((sortType) => (
            <option key={sortType} value={sortType}>
              {sortType}
            </option>
          ))}
        </select>

        <select
          value={filterType}
          onChange={(e) =>
            updateSearchParams(sortType, e.target.value as FilterType)
          }
        >
          {Object.values(FilterTypes).map((filterType) => (
            <option key={filterType} value={filterType}>
              {filterType}
            </option>
          ))}
        </select>
      </div>
      <p className="favorites-count">Ulubione: {favorites.length}</p>
      <div className="dog-grid">
        {filteredDogs.map((dog) => (
          <DogCard
            key={dog.id}
            {...dog}
            isFavorite={favorites.includes(dog.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </>
  );
}

export default Dogs;
