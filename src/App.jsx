
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Garden from "./pages/Garden";
import Beginning from "./pages/Beginning";
import YouJustGetMe from "./pages/YouJustGetMe";
import YouMakeYourWay from "./pages/YouMakeYourWay";
import YouListenToAllMyBlablabla from "./pages/YouListenToAllMyBlablabla";

import ScrollToTop from "./components/ScrollToTop";

function App() {
  const location = useLocation();

  const navigation = {
    "/beginning": {
      previous: { path: "/garden", label: "Back to Garden" },
      next: { path: "/you-just-get-me", label: "Next Memory" },
    },

    "/you-just-get-me": {
      previous: { path: "/beginning", label: "Previous Memory" },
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
        <Route path="/you-just-get-me" element={<YouJustGetMe />} />

        <Route
          path="/you-listen-to-all-my-blablabla"
          element={<YouListenToAllMyBlablabla />}
        />

        <Route
          path="/you-make-your-way"
          element={<YouMakeYourWay />}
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
