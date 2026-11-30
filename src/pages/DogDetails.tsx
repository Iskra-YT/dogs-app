import DogData from "../data/dogs.json";
import { useParams } from "react-router";

function DogDetails() {
  const { id } = useParams();
  const dog = DogData.find((dog) => dog.id === Number(id));

  if (!dog) {
    return <div className="not-found">404: Dog not found</div>;
  }

  return (
    <main className="dog-details">
      <h1>{dog.name}</h1>
      <p>Weight: {dog.weightKg} kg</p>
      <p>Price: {dog.pricePLN} PLN</p>
      <p>{dog.description}</p>
    </main>
  );
}

export default DogDetails;
