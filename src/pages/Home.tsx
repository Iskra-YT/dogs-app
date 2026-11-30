import { Link } from "react-router";

function Home() {
  return (
    <main className="home">
      <p className="home__intro">Hi! This website contains data about dogs.</p>
      <p>Feel free to use</p>
      <Link to="/dogs" className="home__link">this link</Link> to see the list of dogs.
    </main>
  );
}

export default Home;
