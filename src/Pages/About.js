import "./About.css";

function About() {
  return (
    <div className="about-container">
      <h1 className="about-title">About MealDB App</h1>

      <p className="about-text">
        This React application uses the MealDB API to display meal
        information from around the world.
      </p>

      <p className="about-text">
        Users can search meals by name, first letter, category, and
        area. The application is built using React, React Router,
        Axios, and modern JavaScript.
      </p>

      <div className="about-features">
        <h3>Features</h3>
        <ul>
          <li>Search meals by name</li>
          <li>Search meals by first letter</li>
          <li>Filter by category</li>
          <li>Filter by area/country</li>
          <li>View detailed meal information</li>
          <li>React Router navigation</li>
        </ul>
      </div>
    </div>
  );
}

export default About;