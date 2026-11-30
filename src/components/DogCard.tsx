import { useNavigate } from 'react-router';
import type { Dog } from '../types/Dog';

function DogCard({id, name, weightKg, pricePLN, description}: Dog) {
    const navigate = useNavigate();
    return (
        <div className="dog-card" onClick={() => navigate(`/dogs/${id}`)}>
            <h3>{name}</h3>
            <p>Weight: {weightKg} kg</p>
            <p>Price: {pricePLN} PLN</p>
            <p>{description}</p>
        </div>
    )
}

export default DogCard;