import { useState } from "react";
import SortTypes, { type SortTypes as SortType } from "../types/SortTypes";
import DogData from "../data/dogs.json";
import DogCard from "../components/DogCard";

function Dogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortType, setSortType] = useState<SortType>(SortTypes.DEFAULT);

  const filteredDogs = DogData.filter((dog) =>
    dog.name.toLowerCase().includes(searchQuery.toLowerCase()),
  ).sort((a, b) => {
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
