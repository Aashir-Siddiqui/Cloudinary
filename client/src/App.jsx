import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import SingleLocal from "./pages/SingleLocal";
import SingleCloud from "./pages/SingleCloud";
import MultipleLocal from "./pages/MultipleLocal";
import MultipleCloud from "./pages/MultipleCloud";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/local/single" element={<SingleLocal />} />
        <Route path="/cloud/single" element={<SingleCloud />} />
        <Route path="/local/multiple" element={<MultipleLocal />} />
        <Route path="/cloud/multiple" element={<MultipleCloud />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
