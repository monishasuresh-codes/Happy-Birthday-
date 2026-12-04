
import React from "react";
import "./IDontThinkYoullEverKnow.css";

const sunflower = "/images/sunflower2.png";

function IDontThinkYoullEverKnow() {
  return (
    <main className="final-page">
      {/* Sunflower decorations */}
      <div className="final-flowers">
        <img src={sunflower} className="final-flower flower-one" alt="" />
        <img src={sunflower} className="final-flower flower-two" alt="" />
        <img src={sunflower} className="final-flower flower-three" alt="" />
        <img src={sunflower} className="final-flower flower-four" alt="" />
      </div>

      <div className="final-content">

   

        {/* INTRO */}
        <section className="final-intro">
          <p className="final-eyebrow">THERE ARE SOME THINGS I DON'T SAY ENOUGH</p>

          <h1>I Don't Think You'll Ever Know</h1>

          <p className="final-subtitle">
            There are some things I don't think I tell you enough.
          </p>

         
        </section>

        {/* SECTION 01 */}
        <section className="final-section">

          <div className="final-section-heading">
          </div>

          <div className="final-section-body">
            <h2>I miss you more than I say.</h2>

            <div className="final-photo final-photo-wide">
              <img
                src="/images/final-life-together.jpg"
                alt="A favourite memory together"
              />
            </div>

            <p>
              I don't know if you realise how much I miss you when you're
              not around. Sometimes I just wish you were there to listen
              to my random stories or do absolutely nothing with me.
            </p>

            <p>
              There are so many little moments when I wish I could just
              see you. I probably don't say it every time, but I do miss
              you. A lot. ♡
            </p>
            <br/>

                      <div className="final-section-heading">
            <h5>Maybe you don't notice it, but your absence <br/>has a way of making ordinary days <br/>feel a little different. ♡</h5>
          </div>

          </div>
        </section>

        {/* SECTION 02 */}
        <section className="final-section">


          <div className="final-section-body">

            <div className="final-photo final-photo-wide">
              <img
                src="/images/final-life-changes.jpg"
                alt="A memory of us together"
              />
            </div>

            <p>
              I know we'll have our own lives, jobs, responsibilities
              and different paths to follow. Maybe we'll get busier than
              we are now. Maybe meeting each other won't be as easy as
              it is today.
            </p>

            <p>
              But I hope we never become those people who only catch up
              once in a while. I still want to hear all your little
              stories, know about your days and be part of your ordinary
              moments.
            </p>

            <p className="final-highlight">
              I don't mind how much life changes, as long as we don't
              lose this. ♡
            </p>
          </div>
        </section>

        {/* SECTION 03 */}
        <section className="final-section">

          

          <div className="final-section-body">
            <h2>You'll always have me.</h2>

            <div className="final-photo final-photo-wide">
              <img
                src="/images/final-always-here.jpg"
                alt="A special memory together"
              />
            </div>

            <p>
              I don't know where life will take us, but I want you to
              know one thing. I'll always be there.
            </p>

            <p>
              If you ever need me, just call. Even if all you say is
              <em> "Come"</em>, I'll come. Wherever you are, whenever
              you need me.
            </p>

            <p>
              You don't have to explain anything or think twice before
              calling me. Just remember that you have me, okay?
            </p>
          </div>
        </section>

        {/* ENDING */}
        <section className="final-ending">

          <img
            src={sunflower}
            className="final-ending-flower"
            alt=""
          />

          <h2>No matter where life takes us...</h2>

          <h3>I'm just one call away. ♡</h3>

          <p>
            Some things may change, but I hope this never does.
          </p>

        
        </section>

      </div>
    </main>
  );
}

export default IDontThinkYoullEverKnow;
