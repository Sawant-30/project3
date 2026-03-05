import { Link, Outlet } from "react-router-dom";

function About() {
  return (
    <div>
      <h2>About Page</h2>

      <nav>
        <Link to="team">Team</Link> |{" "}
        <Link to="company">Company</Link>
      </nav>

      {/* Nested routes render here */}
      <Outlet />
    </div>
  );
}

export default About;
