
import React from "react";
import { Link } from "react-router-dom";
import "./MyFirstDaughter.css";

const sunflower = "/images/sunflower2.png";

function MyFirstDaughter() {
  return (
    <div className="daughter-page">

      {/* Scattered sunflowers */}
      <div className="daughter-flowers">
        <img src={sunflower} className="daughter-flower flower-one" alt="" />
        <img src={sunflower} className="daughter-flower flower-two" alt="" />
        <img src={sunflower} className="daughter-flower flower-three" alt="" />
        <img src={sunflower} className="daughter-flower flower-four" alt="" />
        <img src={sunflower} className="daughter-flower flower-five" alt="" />
        <img src={sunflower} className="daughter-flower flower-six" alt="" />
      </div>

      <main className="daughter-content">

        

        {/* INTRO */}
        <section className="daughter-intro">
          <h1>You'll Always Be My First</h1>

          <p className="daughter-intro-text">
            Some bonds don't need a name. But this one has
            a place in my heart.
          </p>

          <div className="daughter-divider"></div>

          <p className="daughter-intro-note">
            There are some things I want you to know.
          </p>
        </section>

        {/* SECTION 01 */}
        <section className="daughter-section">
          <div className="daughter-section-label">
             WHAT YOU ARE TO ME
          </div>


          <div className="daughter-section-body">
            <p>
              I don't know how other people see our bond,
              and honestly, I don't care how they choose
              to label it.
            </p>

            <p>
              But when I look at you, I see my daughter.
              Not because I have to explain it to anyone,
              but because that's genuinely how I feel
              about you.
            </p>
          </div>
        </section>

        {/* SECTION 02 */}
        <section className="daughter-section daughter-second-section">
          

          <h2>You'll always be my first daughter.</h2>

          <div className="daughter-section-body">
            <p>
              You are my first daughter, and you'll always
              have that place in my heart. Even if someday
              I have a daughter of my own, that won't
              change what you mean to me.
            </p>

            <p>
              Nobody can take away the place you've
              already made yours.
            </p>
          </div>
        </section>

        {/* ENDING */}
        <section className="daughter-ending">
          <div className="daughter-ending-line"></div>
            <img
            src={sunflower}
            className="daughter-ending-flower"
            alt="Sunflower"
          />
          

          <h2>My first daughter.</h2>
          <h3>My forever first. ♡</h3>

          <p>
            You don't have to understand how much this
            bond means to me. Just know that it does.
          </p>

        
        </section>


      </main>
    </div>
  );
}

export default MyFirstDaughter;
