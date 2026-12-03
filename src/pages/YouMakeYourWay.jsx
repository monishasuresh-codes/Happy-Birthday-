
import React from "react";
import { Link } from "react-router-dom";
import "./YouMakeYourWay.css";

const sunflower = "/images/sunflower2.png";

function YouMakeYourWay() {
  return (
    <main className="way-page">

      {/* Scattered sunflowers */}
      <div className="way-flowers" aria-hidden="true">
        <img src={sunflower} className="way-flower flower-one" alt="" />
        <img src={sunflower} className="way-flower flower-two" alt="" />
        <img src={sunflower} className="way-flower flower-three" alt="" />
        <img src={sunflower} className="way-flower flower-four" alt="" />
        <img src={sunflower} className="way-flower flower-five" alt="" />
        <img src={sunflower} className="way-flower flower-six" alt="" />
        <img src={sunflower} className="way-flower flower-seven" alt="" />
      </div>

      {/* Header */}
      <header className="way-header">
        <Link to="/" className="way-logo">
          A Place Called You.
        </Link>
        <span className="way-page-number">03/</span>
      </header>

      <div className="way-content">

        {/* INTRO */}
        <section className="way-intro">
          <p className="way-eyebrow">
            A COLLECTION OF YOUR LITTLE EFFORTS
          </p>

          <h1>
            You Make Your
            <br />
            <em>Way to Me.</em>
          </h1>

          <p className="way-intro-line">
            It's not just that you come to see me.
          </p>

          <p className="way-intro-highlight">
            It's how excited you are to be with me.
          </p>

        </section>

        {/* 01 - VIDEO LEFT, WORDING RIGHT */}
        <section className="way-memory video-left">
           

          <div className="way-memory-text">
            
            <div className="way-section-heading">
              <h2>All the way to me</h2>
            </div>

            <h3 className="way-highlight">
              You really do come all this way.
            </h3>

            <p className="way-caption">
              You travel all alone just to come and see me.
              <br/>I hope you know I too excited to meet you as much you do.
            </p>
          </div>

          <div className="way-video portrait-video">
            <video controls playsInline preload="metadata">
              <source src="/images/video3.mp4" type="video/mp4" />
              Your browser does not support video.
            </video>
          </div>

        </section>

        {/* 02 - WORDING LEFT, VIDEO RIGHT */}
        <section className="way-memory video-right">

          <div className="way-memory-text">
            <div className="way-section-heading">
              <h2>A little longer?</h2>
            </div>

            <h3 className="way-highlight">
              You're never really ready to leave, are you?
            </h3>

            <p className="way-caption">
              Even after spending all that time together,
              somehow, leaving is still the hardest part.
            </p>
          </div>

          <div className="way-video portrait-video">
            <video controls playsInline preload="metadata" className="video-rotate">
              <source src="/images/video5.mp4" type="video/mp4"  />
              Your browser does not support video.
            </video>
          </div>

        </section>

        {/* 03 - VIDEO LEFT, WORDING RIGHT */}
        <section className="way-memory video-left">

          <div className="way-memory-text">
            <div className="way-section-heading">
              <h2>That excitement</h2>
            </div>

            <h3 className="way-highlight">
              I love how happy you are to see me.
            </h3>

            <p className="way-caption">
              You have no idea how much your excitement
              makes me feel wanted.
            </p>
          </div>

          <div className="way-video portrait-video">
            <video controls playsInline preload="metadata">
              <source src="/images/video4.mp4" type="video/mp4" />
              Your browser does not support video.
            </video>
          </div>

        </section>

        {/* 04 - WORDING LEFT, LANDSCAPE VIDEO RIGHT */}
        <section className="way-memory video-right outing-memory">

          <div className="way-memory-text">
            <div className="way-section-heading">
                <br></br>
                <br>
                </br>
                <br></br>
              <h2>One more outing?</h2>
              <br></br>
              <br/>
              <br/>
            </div>

         

          <div className="way-video landscape-video">
            <video controls playsInline preload="metadata">
              <source src="/images/video6.mp4" type="video/mp4" />
              Your browser does not support video.
            </video>
          </div>
          <br></br>
          <br></br>
             <h3 className="way-highlight">
              You always want to take me somewhere.
            </h3>

            <p className="way-caption">
              It's never just about where we go.
              It's about getting to spend more time together.
            </p>
          </div>

        </section>

        {/* ENDING */}
        <section className="way-ending">

          <img src={sunflower} alt="" />

          <h2>I hope you know...</h2>

          <p className="way-ending-highlight">
            I notice every effort.
          </p>

          <p className="way-ending-text">
            Every journey, every extra minute,
            every plan to see me.
          </p>

          <p className="way-ending-last">
            I may not always say it, but none of it goes unnoticed.
          </p>

          <p className="way-ending-final">
            And I hope you never stop finding reasons to come see me. ♡
          </p>

        </section>

      </div>

      {/* FOOTER */}
      <footer className="way-footer">
        <div className="footer-butt">

        <Link to="/you-just-get-me" className="way-nav-btn">
          Back
        </Link>

        <Link to="/garden" className="way-nav-btn">
          Next
        </Link>
        </div>

      </footer>

      <p className="way-footer-note">
        A LITTLE WORLD THAT WILL ALWAYS BE YOURS
      </p>

    </main>
  );
}

export default YouMakeYourWay;
