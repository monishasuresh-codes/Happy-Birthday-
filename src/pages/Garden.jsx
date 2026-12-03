
import { Link } from "react-router-dom";
import "./Garden.css";

function Garden() {
  return (
    <div className="garden-page">


<img
  src="/images/sunflower2.png"
  alt=""
  className="garden-flower flower-center"
/>


      <header className="garden-header">
        <Link to="/" className="garden-logo">
          A Place Called You.
        </Link>
      </header>

      <main className="garden-welcome">

        <p className="garden-label">
          A LITTLE PLACE MADE OF MEMORIES
        </p>

        <h1>
          Welcome to
          <br />
          <span>our little garden.</span>
        </h1>

        <p className="garden-intro">
          I've kept a few pieces of us here.
          <br />
          Take a little walk through them.
        </p>

        <Link to="/beginning" className="start-button">
          Let's Begin 
        </Link>

      </main>

      <footer className="garden-footer">
        A LITTLE WORLD THAT WILL ALWAYS BE YOURS
      </footer>

    </div>
  );
}

export default Garden;
