
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Garden from "./pages/Garden";
import Beginning from "./pages/Beginning";
import YouJustGetMe from "./pages/YouJustGetMe";
import YouMakeYourWay from "./pages/YouMakeYourWay";
import YouListenToAllMyBlablabla from "./pages/YouListenToAllMyBlablabla";
import SomewhereBetweenEveryGoodbyeAndHello from "./pages/SomewhereBetweenEveryGoodbyeAndHello";
import IDontThinkYoullEverKnow from "./pages/IDontThinkYoullEverKnow";
import MyFirstDaughter from "./pages/MyFirstDaughter";
import YouAreMyHome from "./pages/YouAreMyHome";

function App() {
  const location = useLocation();

  const navigation = {
    "/beginning": {
      previous: {
        path: "/garden",
        label: "Back",
      },
      next: {
        path: "/you-just-get-me",
        label: "Next",
      },
    },

    "/you-just-get-me": {
      previous: {
        path: "/beginning",
        label: "Back",
      },
      next: {
        path: "/you-listen-to-all-my-blablabla",
        label: "Next",
      },
    },

    "/you-listen-to-all-my-blablabla": {
      previous: {
        path: "/you-just-get-me",
        label: "Back",
      },
      next: {
        path: "/you-make-your-way",
        label: "Next",
      },
    },

    "/you-make-your-way": {
      previous: {
        path: "/you-listen-to-all-my-blablabla",
        label: "Back",
      },
      next: {
        path: "/somewhere-between-every-goodbye-and-hello",
        label: "Next",
      },
    },

    "/somewhere-between-every-goodbye-and-hello": {
      previous: {
        path: "/you-make-your-way",
        label: "Back",
      },
      next: {
        path: "/i-dont-think-youll-ever-know",
        label: "Next",
      },
    },

    "/i-dont-think-youll-ever-know": {
      previous: {
        path: "/somewhere-between-every-goodbye-and-hello",
        label: "Back",
      },
      next: {
        path: "/my-first-daughter",
        label: "Next",
      },
    },

    "/my-first-daughter": {
      previous: {
        path: "/i-dont-think-youll-ever-know",
        label: "Back",
      },
      next: {
        path: "/you-are-my-home",
        label: "Next",
      },
    },

    "/you-are-my-home": {
      previous: {
        path: "/my-first-daughter",
        label: "Back",
      },
      next: {
        path: "/garden",
        label: "Exit",
      },
    },
  };

  const currentNavigation = navigation[location.pathname];

  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/garden" element={<Garden />} />

        <Route path="/beginning" element={<Beginning />} />

        <Route
          path="/you-just-get-me"
          element={<YouJustGetMe />}
        />

        <Route
          path="/you-listen-to-all-my-blablabla"
          element={<YouListenToAllMyBlablabla />}
        />

        <Route
          path="/you-make-your-way"
          element={<YouMakeYourWay />}
        />

        <Route
          path="/somewhere-between-every-goodbye-and-hello"
          element={<SomewhereBetweenEveryGoodbyeAndHello />}
        />

        <Route
          path="/i-dont-think-youll-ever-know"
          element={<IDontThinkYoullEverKnow />}
        />

        <Route
          path="/my-first-daughter"
          element={<MyFirstDaughter />}
        />

        <Route
          path="/you-are-my-home"
          element={<YouAreMyHome />}
        />
      </Routes>

      {currentNavigation && (
        <Footer
          previous={currentNavigation.previous}
          next={currentNavigation.next}
        />
      )}
    </>
  );
}

export default App;
