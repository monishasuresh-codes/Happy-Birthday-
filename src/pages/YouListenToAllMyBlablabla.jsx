
import React from "react";
import { Link } from "react-router-dom";
import "./YouListenToAllMyBlablabla.css";

const sunflower = "/images/sunflower2.png";

function YouListenToAllMyBlablabla() {
  return (
    <main className="listen-page">

      {/* SUNFLOWER DECORATIONS */}
      <div className="listen-flowers" aria-hidden="true">
        <img src={sunflower} className="listen-flower lf-one" alt="" />
        <img src={sunflower} className="listen-flower lf-two" alt="" />
        <img src={sunflower} className="listen-flower lf-three" alt="" />
        <img src={sunflower} className="listen-flower lf-four" alt="" />
        <img src={sunflower} className="listen-flower lf-five" alt="" />
        <img src={sunflower} className="listen-flower lf-six" alt="" />
      </div>

     

      <div className="listen-content">

        {/* INTRO */}
        <section className="listen-intro">

          <p className="listen-eyebrow">
            A COLLECTION OF ENDLESS TALKS
          </p>

          <h1>
            You Listen to All
            <br />
            <em>My Blablabla.</em>
          </h1>

          <p className="listen-intro-line">
            And somehow, you never get tired of listening.
          </p>

          <p className="listen-intro-subtitle">
            Some people make you think before you speak.
            With you, I never have to.
          </p>



        </section>

        {/* MEMORY 01 */}
        <section className="listen-memory">

          <div className="listen-memory-heading">
            <div>
              <p className="listen-label">
                THE RANDOMEST CONVERSATIONS
              </p>
              <h2>One random thought turns into a whole story.</h2>
            </div>
          </div>

          <div className="listen-video-row">

            

            <div className="listen-video-text">
              <p className="listen-small-heading">
                AND HERE I GO AGAIN...
              </p>

              <h3>
                Starting with one little thing and somehow
                ending up telling you an entire story.
              </h3>

              <p>
                Sometimes even I don't know how I end up
                talking about these things. One topic becomes
                another, and before I know it, I've told you
                a hundred different things.
              </p>

              <p className="listen-highlight">
                Not everything I say makes sense.
                But you listen anyway. ♡
              </p>
            </div>

          </div>
        </section>

        {/* MEMORY 02 */}
        <section className="listen-no-filter">
                      <div className="listen-video-row">

            <div className="listen-video portrait-listen-video">
              <video controls playsInline preload="metadata">
                <source
                  src="/images/video7.mp4"
                  type="video/mp4"
                />
                Your browser does not support video.
              </video>
            </div>
            </div>

        
          <h2>
            With you, I never have to
            <br />
            <em>think twice.</em>
          </h2>

          <div className="listen-paragraphs">

            <p>
              I never have to think about what I'm going
              to say before I start talking to you.
            </p>

            <p>
              I don't have to arrange my thoughts, find
              the right words or wonder whether something
              sounds silly.
            </p>

            <p>
              I can jump from one topic to another,
              talk endlessly and say whatever comes
              to my mind.
            </p>

          </div>

          <div className="listen-no-filter-quote">
            <h3>I can just be me.</h3>
            <p>No filter. No pretending. No holding back.</p>
          </div>

          <p className="listen-no-filter-ending">
            Because around you, I don't feel the need
            to be someone else.
          </p>

        </section>

        {/* MEMORY 03 */}
        <section className="listen-patience">

          <div className="listen-memory-heading">

            <div>
              <p className="listen-label">
                YOU LET ME GO ON AND ON
              </p>

              <h2>
                Even when I have a hundred things to say.
              </h2>
            </div>
          </div>

          <div className="listen-patience-card">

            <p className="listen-tamil-line">
              Naa evlo pesunalum...
            </p>

            <h3>
              Nee adha porumaya kekkura.
            </h3>


            <p>
              You never make me feel like I've talked too
              much. You let me finish every little story,
              even when it takes forever.
            </p>

            <p>
              I don't always need advice or an answer.
              Sometimes I just want to talk, and you're
              there to hear me out.
            </p>

          </div>

        </section>

        {/* ENDING */}
        <section className="listen-ending">

          <img src={sunflower} alt="" />

          <p className="listen-eyebrow">
            AND THAT MEANS MORE THAN YOU KNOW
          </p>

          <h2>
            Thank you for listening.
          </h2>

          <p className="listen-ending-text">
            For every random story, every unnecessary
            detail, every repeated conversation and
            every little thing I just had to tell you.
          </p>

          <p className="listen-ending-highlight">
            I hope I never have to make myself
            quieter around you.
          </p>

          <span className="listen-heart">♡</span>

        </section>

      </div>

     

      <p className="listen-footer-note">
        A LITTLE WORLD THAT WILL ALWAYS BE YOURS
      </p>

    </main>
  );
}

export default YouListenToAllMyBlablabla;
