
import React from "react";
import { Link } from "react-router-dom";
import "./YouJustGetMe.css";

const sunflower = "/images/sunflower2.png";

function YouJustGetMe() {
  return (
    <main className="you-page">

      {/* Sunflower decorations */}
      <div className="you-flowers" aria-hidden="true">
        <img src={sunflower} className="you-flower flower-one" />
        <img src={sunflower} className="you-flower flower-two" />
        <img src={sunflower} className="you-flower flower-three" />
        <img src={sunflower} className="you-flower flower-four" />
        <img src={sunflower} className="you-flower flower-five" />
        <img src={sunflower} className="you-flower flower-six" />
      </div>

      {/* Page heading */}
      <header className="you-header">
        <Link to="/" className="you-logo">
          A Place Called You.
        </Link>
        <span className="you-page-number">02/</span>
      </header>

      <div className="you-content">

        {/* Intro */}
        <section className="you-intro">
          <p className="you-eyebrow">A COLLECTION OF LITTLE THINGS</p>

          <h1>
            You Just <em>Get Me.</em>
          </h1>

          <p className="you-intro-text">
           You never let the little things <br></br> I wish for
remain just things I wish for.
          </p>

          
        </section>

        {/* 01 - Letters */}
        <section className="you-memory letters-memory">
          <div className="you-section-heading">
            <h2>The letters</h2>
            <img src={sunflower} alt="" />
          </div>

          <p className="you-caption">You remembered.</p>

          <div className="letter-gallery">
            <figure className="you-photo photo-tilt-left">
              <img
                src="/images/birthday-letter.jpg"
                alt="The birthday letter"
              />
              <figcaption>the birthday letter</figcaption>
            </figure>

            <figure className="you-photo photo-tilt-right">
              <img
                src="/images/college-ending-letter.jpg"
                alt="The letter from the end of college"
              />
              <figcaption>the one before we left</figcaption>
            </figure>
          </div>
        </section>

        {/* 02 - Doodles */}
        <section className="you-memory doodle-memory">
          <div className="you-section-heading">
            <h2>The doodles</h2>
            <img src={sunflower} alt="" />
          </div>

          <div className="doodle-layout">
            <div className="doodle-words">
              <h3>My favourite canvas.</h3>
              <p>You gave me your hand.</p>
            </div>

            <figure className="you-photo doodle-photo photo-tilt-right">
              <img
                src="/images/doodle.jpeg"
                alt="Doodles drawn on her hand"
              />
            </figure>
          </div>
        </section>

       

        {/* 04 - Biting */}
        <section className="you-memory biting-memory">
          <div className="you-section-heading">
            <h2>My weird little love language</h2>
            <img src={sunflower} alt="" />
          </div>

          <div className="biting-layout">
            
              <div className="feeding-video video-main">
              <video controls playsInline preload="metadata">
                <source
                  src="/images/video2.mp4"
                  type="video/mp4"
                />
                Your browser does not support video.
              </video>
            </div>
           

            <div className="biting-words">
              <h3>Weird!</h3>
              <p>Apparently, biting you became my thing and you never complained about it even it hurts.</p>
            </div>
          </div>
        </section>

        {/* 05 - Feeding */}
        <section className="you-memory feeding-memory">
          <div className="you-section-heading">
            <h2>A little thing that meant a lot</h2>
            <img src={sunflower} alt="" />
          </div>

          <p className="feeding-caption">
            I never knew something so small could make me feel so loved.
          </p>

          <div className="feeding-videos">
            <div className="feeding-video video-main">
              <video controls playsInline preload="metadata">
                <source
                  src="/images/video1.mp4"
                  type="video/mp4"
                />
                Your browser does not support video.
              </video>
            </div>

            
          </div>
        </section>

        {/* Ending */}
        <section className="you-ending">
  <img src={sunflower} alt="" />

  <p className="you-ending-line">
    You make the little things<br />
    <em>feel special.</em>
  </p>

  <p className="you-ending-subtitle">
    And I remember them too. ♡
  </p>

  <p className="you-final-paragraph">
    I know you haven't made every wish of mine come true, but I know one
    thing for sure — you'll never forget the things I've told you I wish for.

    Even if it takes time, I know you'll keep them somewhere in your mind
    until the day you can finally make them happen.

    And that's what makes your little efforts so special to me. ♡
  </p>
</section>

      </div>

      {/* Navigation */}
      <footer className="you-footer">
        <div className="footer-button">
        <Link to="/beginning" className="you-nav-btn">
           Back
        </Link>

        <Link to="/you-make-your-way" className="you-nav-btn">
          Next
        </Link>
        </div>
      </footer>

      <p className="you-footer-note">
        A LITTLE WORLD THAT WILL ALWAYS BE YOURS
      </p>

    </main>
  );
}

export default YouJustGetMe;
