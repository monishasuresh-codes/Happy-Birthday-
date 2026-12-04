
import React from "react";
import { Link } from "react-router-dom";
import "./SomewhereBetweenEveryGoodbyeAndHello.css";

const sunflower = "/images/sunflower2.png";

function SomewhereBetweenEveryGoodbyeAndHello() {
  return (
    <main className="goodbye-page">

      {/* SUNFLOWER DECORATIONS */}
      <div className="goodbye-flowers" aria-hidden="true">
        <img src={sunflower} className="goodbye-flower flower-one" alt="" />
        <img src={sunflower} className="goodbye-flower flower-two" alt="" />
        <img src={sunflower} className="goodbye-flower flower-three" alt="" />
        <img src={sunflower} className="goodbye-flower flower-four" alt="" />
        <img src={sunflower} className="goodbye-flower flower-five" alt="" />
      </div>

      

      <div className="goodbye-content">

        {/* INTRO */}
        <section className="goodbye-intro">
          <p className="goodbye-eyebrow">
            THE MOMENTS IN BETWEEN
          </p>

          <h1>
            Somewhere Between
            <br />
            <em>Every Goodbye</em>
            <br />
            and Hello.
          </h1>

          <p className="goodbye-intro-line">
            With you, every hello feels good,
            <br />
            and every goodbye feels harder.
          </p>

        </section>

        {/* SECTION 01 */}
        <section className="goodbye-section goodbye-first-section">

          <div className="goodbye-section-heading">
            <h2>The things I never say</h2>
          </div>

          <div className="goodbye-first-content">
            <h3>
              There's always a little more time
              I'd like to have.
            </h3>

            <p>
              When you're with me, I keep telling you to go.
              But honestly, I don't think I ever really want you to.
            </p>

            <p>
              If I don't tell you to leave, I know you probably
              won't. So I end up being the one who says it,
              even when a little part of me wants to ask you
              to stay.
            </p>
          </div>

          <div className="goodbye-flower-divider">
            <img src={sunflower} alt="" />
          </div>

        </section>

        {/* SECTION 02 */}
        <section className="goodbye-section goodbye-journey-section">

          <div className="goodbye-section-heading">
            <h2>The journey back</h2>
          </div>

          <h3 className="goodbye-journey-heading">
            I don't know what I did to deserve
            this much excitement.
          </h3>

          {/* RAILWAY JOURNEY VIDEO */}
          <div className="goodbye-video">
            <video controls playsInline preload="metadata">
              <source
                src="/images/video8.mp4"
                type="video/mp4"
              />
              Your browser does not support video.
            </video>
          </div>

          <div className="goodbye-journey-text">

            <p className="goodbye-journey-opening">
              I don't know why you're this excited to be around me.
            </p>

            <p>
              Every time I travel from Chennai to my hometown,
              you come all the way to the railway station with me.
              You stay there until my train arrives, and then you
              travel back home all by yourself.
            </p>

            <p>
              And when I tell you I'm alone at the hostel,
              you come there to see me too.
            </p>

            <p>
              I honestly don't know what I've done to make you
              do all these things for me. I don't even know
              what I'm supposed to do in return.
            </p>

            <p>
              But one thing I do know is that every time I see
              how excited you are to meet me, it makes me feel
              so, so loved.
            </p>

            <p className="goodbye-journey-ending">
              I hope you never stop being that excited to see me. ♡
            </p>

          </div>

        </section>

        {/* CLOSING */}
        <section className="goodbye-ending">

          <img src={sunflower} alt="" />

          <h2>
            Every hello feels good.
            <br />
            Every goodbye feels harder.
          </h2>

          <p>
            Maybe I don't say "don't go" enough,
            but I hope you know that a part of me
            always wants a little more time with you. ♡
          </p>

        </section>

      </div>

    </main>
  );
}

export default SomewhereBetweenEveryGoodbyeAndHello;
