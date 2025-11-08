import React from "react";
import { NavLink } from "react-router-dom";

const CountryCard = ({ country }) => {
  const { flags, name, population, region, capital } = country;

  return (
    <li className="country-card card">
      <div className="container-card bg-white-box">
        <img
          src={flags?.svg}
          alt={flags?.alt || name.common}
          className="flag-image"
        />
        <div className="countryInfo">
          <p className="card-title">{name.common}</p>
          <p>
            <span className="card-description">Population:</span>{" "}
            {population.toLocaleString()}
          </p>
          <p>
            <span className="card-description">Region:</span> {region}
          </p>
          <p>
            <span className="card-description">Capital:</span>{" "}
            {capital ? capital[0] : "N/A"}
          </p>

          <NavLink to={`/country/${name.common}`}>
            <button>Read More</button>
          </NavLink>
        </div>
      </div>
    </li>
  );
};

export default CountryCard;
