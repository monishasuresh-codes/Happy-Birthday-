
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Garden from "./pages/Garden";
import Beginning from "./pages/Beginning";
import YouJustGetMe from "./pages/YouJustGetMe";
import YouMakeYourWay from "./pages/YouMakeYourWay";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/garden" element={<Garden />} />
        <Route path="/beginning" element={<Beginning/>}
         />
         <Route path="/you-just-get-me" element={<YouJustGetMe />} />
         <Route
  path="/you-make-your-way"
  element={<YouMakeYourWay />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
