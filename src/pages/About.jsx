import React from "react";
import "../App.css";
import countryFacts from "../api/countryData.json"; // ✅ make sure file name matches exactly

const About = () => {
  return (
    <section className="section-about container">
      <h2 className="container-title">
        Here are the Interesting Facts
        <br />
        we're proud of
      </h2>

      <div className="gradient-cards">
        {countryFacts.map((country) => {
          const { id, countryName, capital, population, interestingFact } = country;

          // ✅ must be in same line as return or wrap in parentheses
          return (
            <div className="card" key={id}>
              <div className="container-card bg-yellow-box">
                <p className="card-title">{countryName}</p>
                <p>
                  <span className="card-description">Capital:</span> {capital}
                </p>
                <p>
                  <span className="card-description">Population:</span> {population}
                </p>
                <p>
                  <span className="card-description">Interesting Fact:</span> {interestingFact}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default About;
