import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to MealDB App 🍽️</h1>

      <p className="home-description">
        Discover delicious meals from around the world.
        Search meals by name, first letter, category, and area.
      </p>

      <div className="home-card">
        <h2>Features</h2>

        <ul>
          <li>🔍 Search Meals by Name</li>
          <li>🔤 Search by First Letter</li>
          <li>📂 Filter by Category</li>
          <li>🌍 Filter by Area/Country</li>
          <li>📖 View Complete Meal Details</li>
          <li>⚡ Fast Navigation with React Router</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;