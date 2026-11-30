import { Link } from "react-router";

function Home() {
  return (
    <>
      <p>Hi! This website contains data about dogs.</p>
      <p>Feel free to use</p>
      <Link to="/dogs">this link</Link> to see the list of dogs.
    </>
  );
}

export default Home;
