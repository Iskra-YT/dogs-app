import DogData from "../data/dogs.json";
import DogCard from "../components/DogCard";

function Dogs() {
  return (
    <>
      {DogData.map((dog) => (
        <DogCard key={dog.id} {...dog} />
      ))}
    </>
  );
}

export default Dogs;
