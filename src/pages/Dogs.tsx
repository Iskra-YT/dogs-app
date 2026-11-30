import DogData from '../data/dogs.json'

function Dogs() {
    DogData.forEach((dog) => {
        console.log(dog.name);
    }
}

export default Dogs;