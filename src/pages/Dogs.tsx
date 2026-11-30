import { useState } from "react";
import DogData from "../data/dogs.json";
import DogCard from "../components/DogCard";

function Dogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredDogs = DogData.filter((dog) =>
    dog.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Search for a dog..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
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
