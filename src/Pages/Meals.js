import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Meal.css";

function Meals() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    getMeals();
    getCategories();
    getAreas();
  }, []);

  const getMeals = async () => {
    const res = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );
    setMeals(res.data.meals);
  };

  const getCategories = async () => {
    const res = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    setCategories(res.data.categories);
  };

  const getAreas = async () => {
    const res = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
    );
    setAreas(res.data.meals);
  };

  const searchMeal = async () => {
    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );
    setMeals(res.data.meals || []);
  };

  const searchFirstLetter = async (letter) => {
    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
    );
    setMeals(res.data.meals || []);
  };

  const filterCategory = async (category) => {
    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    setMeals(res.data.meals || []);
  };

  const filterArea = async (area) => {
    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
    );
    setMeals(res.data.meals || []);
  };

  return (
    <div className="meals-page">
      <h1 className="page-title">Meals</h1>

      <div className="search-section">
        <input
          className="search-input"
          type="text"
          placeholder="Search Meal"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="search-btn"
          onClick={searchMeal}
        >
          Search
        </button>
      </div>

      <div className="filter-section">
        <h3>Search By First Letter</h3>

        <div className="letters-container">
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
            <button
              key={letter}
              className="letter-btn"
              onClick={() => searchFirstLetter(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      <div className="dropdown-section">
        <div>
          <h3>Categories</h3>

          <select
            className="dropdown"
            onChange={(e) => filterCategory(e.target.value)}
          >
            <option>Select Category</option>

            {categories.map((cat) => (
              <option key={cat.idCategory}>
                {cat.strCategory}
              </option>
            ))}
          </select>
        </div>

        <div>
          <h3>Area</h3>

          <select
            className="dropdown"
            onChange={(e) => filterArea(e.target.value)}
          >
            <option>Select Area</option>

            {areas.map((area, index) => (
              <option key={index}>
                {area.strArea}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="meals-container">
        {meals?.map((meal) => (
          <div className="meal-card" key={meal.idMeal}>
            <Link
              className="meal-link"
              to={`/meal/${meal.idMeal}`}
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="meal-image"
              />

              <h4 className="meal-name">
                {meal.strMeal}
              </h4>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Meals;