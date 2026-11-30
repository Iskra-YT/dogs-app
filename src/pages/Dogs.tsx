import { useState } from "react";
import SortTypes, { type SortTypes as SortType } from "../types/SortTypes";
import FilterTypes, {
  type FilterTypes as FilterType,
} from "../types/FilterTypes";
import DogData from "../data/dogs.json";
import DogCard from "../components/DogCard";
import { useNavigate } from "react-router";

function Dogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortType, setSortType] = useState<SortType>(SortTypes.DEFAULT);
  const [filterType, setFilterType] = useState<FilterType>(FilterTypes.NONE);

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
      <div>
        <input
          type="text"
          placeholder="Search for a dog..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value as SortType)}
        >
          {Object.values(SortTypes).map((sortType) => (
            <option key={sortType} value={sortType}>
              {sortType}
            </option>
          ))}
        </select>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as FilterType)}
        >
          {Object.values(FilterTypes).map((filterType) => (
            <option key={filterType} value={filterType}>
              {filterType}
            </option>
          ))}
        </select>
      </div>
      <div>
        {filteredDogs.map((dog) => (
          <DogCard key={dog.id} {...dog} />
        ))}
      </div>
    </>
  );
}

export default Dogs;
