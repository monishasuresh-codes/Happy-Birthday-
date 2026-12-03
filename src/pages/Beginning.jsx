
import { Link } from "react-router-dom";
import "./Beginning.css";

function Beginning() {
  return (
    <div className="beginning-page">

        {/* Scattered sunflower decorations */}
<div className="sunflower-scatter" aria-hidden="true">
  <img src="/images/sunflower2.png" className="scatter flower-a" alt="" />
  <img src="/images/sunflower2.png" className="scatter flower-b" alt="" />
  <img src="/images/sunflower2.png" className="scatter flower-c" alt="" />
  <img src="/images/sunflower2.png" className="scatter flower-d" alt="" />
  <img src="/images/sunflower2.png" className="scatter flower-e" alt="" />
  <img src="/images/sunflower2.png" className="scatter flower-f" alt="" />
  <img src="/images/sunflower2.png" className="scatter flower-g" alt="" />
  <img src="/images/sunflower2.png" className="scatter flower-h" alt="" />
  <img src="/images/sunflower2.png" className="scatter flower-i" alt="" />
  <img src="/images/sunflower2.png" className="scatter flower-j" alt="" />
</div>

      {/* Header */}
      <header className="beginning-header">
        <Link to="/garden" className="beginning-logo">
          A Place Called You
        </Link>

        <span className="beginning-number">
          01 / 
        </span>
      </header>

      {/* Memory content */}
      <main className="beginning-content">

        <p className="beginning-label">
          EVERY STORY HAS A BEGINNING
        </p>

        <h1>
          I Don't Know
          <br />
          When It <span>Happened.</span>
        </h1>

        <div className="beginning-divider"></div>

        <section className="memory-section">
          <p>
            We were in the same class.
            <br />
            In the same friend group.
            <br />
            Around each other for so long.
          </p>

          <p>
            Yet, somehow, we barely knew each other.
          </p>

          <p>
            Then came that college event 
            <br></br>and maybe
            that's where something quietly began.
          </p>
        </section>

        {/* Sunflower decoration */}
       

        <section className="memory-section">
          <h2>Funny how life works, isn't it?</h2>

          <p>
            I don't know exactly when you became
            this close to me.
          </p>

          <p>
            I just know that somewhere along the way,
            you became my favourite chapter.
          </p>
        </section>

        <div className="beginning-divider"></div>

<section className="chennai-section">
  <div className="journey-card">

    <span className="journey-number">A LITTLE TWIST OF FATE</span>

    <h2>SOMETIMES, LIFE HAS ITS OWN PLANS</h2>

    <div className="journey-thought">
      <p>Maybe Chennai wasn't</p>
      <p>my favourite decision.</p>
    </div>

    <div className="journey-divider">✦ ───────── ✦</div>

    <p className="journey-text">
      Maybe this college wasn't what I hoped it would be.
    </p>

    <p className="journey-text">
      Sometimes I even wonder if coming here was the right choice.
    </p>

    <p className="journey-highlight">
      But when it comes to you, I'd choose every bit of that journey again.
    </p>

    <div className="journey-found">
      <h3>Because somewhere in all of it,</h3>
      <h3 className="gold-text">I found you.</h3>
      <p>And you turned out to be one of the most beautiful parts of my life.</p>
    </div>


    <p className="journey-footer-quote">
      Maybe I didn't love every part of the journey, but I'll always love
      the part that led me to you.
    </p>

  </div>
</section>


        

      </main>

      {/* Footer */}
     
<footer className="beginning-footer">
  <Link to="/garden" className="footer-nav-btn back-btn">
    Back 
  </Link>

  <Link to="/you-just-get-me" className="footer-nav-btn next-btn">
    Next 
  </Link>
</footer>


    </div>
  );
}

export default Beginning;
