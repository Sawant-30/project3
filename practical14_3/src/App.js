import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Team from "./components/Team";
import Company from "./components/Company";

function App() {
  return (
    <BrowserRouter>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>

        <Route path="/" element={<Home />} />

        {/* Parent Route */}
        <Route path="/about" element={<About />}>

          {/* Nested Routes */}
          <Route path="team" element={<Team />} />
          <Route path="company" element={<Company />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
