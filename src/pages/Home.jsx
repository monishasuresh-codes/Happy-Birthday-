
import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* Navigation */}
      {/* <nav className="navbar">
        <h2>A Place Called You.</h2>
        <span>OUR LITTLE WORLD</span>
      </nav> */}

      {/* Main Hero Section */}
      <main className="hero-section">

        {/* Left Side - Content */}
        <div className="hero-content">

          <p className="welcome-text">
            A COLLECTION OF LITTLE THINGS
          </p>

          <h1>
            A Place Called
            <br />
            <span>You.</span>
          </h1>

          <p className="subtitle">
            Somewhere, life gave me you.
            <br />
            And somehow, you became one of my
            favourite chapter of it.
          </p>
        

        {/* Right Side - Sunflower Sticker */}
        <div className="hero-image">

          <img
            src="/images/sunflower1.png"
            alt="Golden Sunflower"
            className="flower-sticker"
          />
           </div>

          <Link to="/garden" className="enter-button">
  See You Through My Eyes
  
</Link>

       
        
</div>

      </main>

      {/* Bottom Text */}
      <footer className="home-footer">
        MADE OF MEMORIES, MOMENTS & YOU
      </footer>

    </div>
  );
}

export default Home;
