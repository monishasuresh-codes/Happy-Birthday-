
import React from "react";
import { Link } from "react-router-dom";
import "./YouAreMyHome.css";

const sunflower = "/images/sunflower2.png";

function YouAreMyHome() {
  return (
    <div className="home-page">

      {/* SCATTERED SUNFLOWERS */}
      <div className="home-flowers">
        <img src={sunflower} className="home-flower flower-one" alt="" />
        <img src={sunflower} className="home-flower flower-two" alt="" />
        <img src={sunflower} className="home-flower flower-three" alt="" />
        <img src={sunflower} className="home-flower flower-four" alt="" />
        <img src={sunflower} className="home-flower flower-five" alt="" />
        <img src={sunflower} className="home-flower flower-six" alt="" />
      </div>

      <main className="home-content">



        {/* INTRO */}
        <section className="home-intro">
          <p className="home-small-title">AND FINALLY...</p>

          <h1>You Are My Home</h1>

          <p className="home-intro-subtitle">
            Not a place. A person.
          </p>

          <div className="home-hero-image">
            <img
              src="/images/image2.jpeg"
              alt="A special memory"
            />
          </div>

          <p className="home-image-caption">
            Some people just feel like home.
            You're that person to me.
          </p>
        </section>

        {/* SECTION 01 */}
        <section className="home-section">
          <div className="home-section-label">
            WHERE I RUN TO
          </div>

          <h2>You're the person I look for.</h2>

          <div className="home-section-body">
            <p>
              Whenever something happens, whether I'm
              happy, upset, confused or just have something
              silly to tell, you're one of the first people
              I want to run to.
            </p>

            <p>
              I don't always need you to fix things.
              Sometimes I just need you to be there.
              Somehow, that is enough.
            </p>
          </div>
        </section>

        {/* SECTION 02 */}
        <section className="home-section">
          <div className="home-section-label">
            A PLACE TO BE MYSELF
          </div>

          <h2>You never made me feel difficult to handle.</h2>

          <div className="home-section-body">
            <p>
              You've given me a shoulder to lean on,
              a place to let everything out, and the
              comfort of knowing I don't have to pretend
              I'm okay all the time.
            </p>

            <p>
              I hope I've made you feel the same way.
              I hope you know you can come to me with
              every little thing, without wondering
              whether you're too much.
            </p>
          </div>
        </section>

        {/* SECTION 03 */}
        <section className="home-section home-last-section">
          <div className="home-section-label">
           WHENEVER LIFE GETS HARD
          </div>

          <h2>Please, never hesitate to come to me.</h2>

          <div className="home-section-body">
            <p>
              I don't want you to sit with something
              difficult all by yourself, wondering
              whether you should tell me or whether
              you're troubling me.
            </p>

            <p>
              Whatever it is, however big or small,
              I want you to know you can always
              come to me.
            </p>
          </div>
        </section>

        {/* PROMISE HIGHLIGHT */}
        <section className="home-promise">

          <p className="home-promise-label">
            A PROMISE FROM ME TO YOU
          </p>

          <h2>Whenever life gets hard...</h2>

          <h3>Just run to me.</h3>

          <div className="home-promise-divider"></div>

          <p className="home-tanglish">
            Unakku edhunaalum enkitta vandhudu, sariyaa?
          </p>

          <p className="home-promise-text">
            You don't have to think twice.
            You don't have to explain everything.
            You don't have to pretend you're okay.
          </p>

          <h3 className="home-take-care">
            Naa unna paathukuren. ♡
          </h3>

          <p className="home-promise-text">
            Whenever something feels too heavy,
            just come to me. I'll be here.
          </p>

        </section>

        {/* FINAL ENDING */}
        <section className="home-ending">


          <img
            src={sunflower}
            className="home-ending-flower"
            alt="Sunflower"
          />

          <h2>You are my home.</h2>

          <h3>And you always will be. ♡</h3>

          <p>
            No matter where life takes us,
            I hope we always find our way back
            to each other.
          </p>

        </section>

        {/* FINAL MESSAGE */}
        <section className="home-final-message">
          <div className="home-final-line"></div>

          <h2>A place called you. ♡</h2>

        </section>

   

      </main>
    </div>
  );
}

export default YouAreMyHome;
