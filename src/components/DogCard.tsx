import type { Dog } from '../types/Dog';

function DogCard({id, name, weightKg, pricePLN, description}: Dog) {
    return (
        <div className="dog-card">
            <h3>{name}</h3>
            <p>Weight: {weightKg} kg</p>
            <p>Price: {pricePLN} PLN</p>
            <p>{description}</p>
        </div>
    )
}

export default DogCard;