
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
        label: "Back to Garden",
      },
      next: {
        path: "/you-just-get-me",
        label: "Next Memory",
      },
    },

    "/you-just-get-me": {
      previous: {
        path: "/beginning",
        label: "Previous Memory",
      },
      next: {
        path: "/you-listen-to-all-my-blablabla",
        label: "Next Memory",
      },
    },

    "/you-listen-to-all-my-blablabla": {
      previous: {
        path: "/you-just-get-me",
        label: "Previous Memory",
      },
      next: {
        path: "/you-make-your-way",
        label: "Next Memory",
      },
    },

    "/you-make-your-way": {
      previous: {
        path: "/you-listen-to-all-my-blablabla",
        label: "Previous Memory",
      },
      next: {
        path: "/somewhere-between-every-goodbye-and-hello",
        label: "Next Memory",
      },
    },

    "/somewhere-between-every-goodbye-and-hello": {
      previous: {
        path: "/you-make-your-way",
        label: "Previous Memory",
      },
      next: {
        path: "/i-dont-think-youll-ever-know",
        label: "Next Memory",
      },
    },

    "/i-dont-think-youll-ever-know": {
      previous: {
        path: "/somewhere-between-every-goodbye-and-hello",
        label: "Previous Memory",
      },
      next: {
        path: "/my-first-daughter",
        label: "Next Memory",
      },
    },

    "/my-first-daughter": {
      previous: {
        path: "/i-dont-think-youll-ever-know",
        label: "Previous Memory",
      },
      next: {
        path: "/you-are-my-home",
        label: "Next Memory",
      },
    },

    "/you-are-my-home": {
      previous: {
        path: "/my-first-daughter",
        label: "Previous Memory",
      },
      next: {
        path: "/garden",
        label: "Back to Garden",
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
