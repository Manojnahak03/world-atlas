import React, { useEffect, useState } from "react";
import CountryCard from "../Components/Layout/CountryCard";
import SearchFilter from "../Components/UI/SearchFilter";
import { getCountryData } from "../api/postApi";
import "../App.css";

const Country = () => {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await getCountryData();
        setCountries(response.data);
        setFilteredCountries(response.data);
      } catch (error) {
        console.error("API Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  if (loading) {
    return (
      <section className="loader-section">
        <div className="loader"></div>
      </section>
    );
  }

  if (filteredCountries.length === 0) {
    return <h2 style={{ textAlign: "center", color: "#fff" }}>No Country Found</h2>;
  }

  return (
    <section className="country-section container">
      <SearchFilter
        countries={countries}
        setFilteredCountries={setFilteredCountries}
      />

      <ul className="grid grid-four-cols">
        {filteredCountries.map((country, index) => (
          <CountryCard key={index} country={country} />
        ))}
      </ul>
    </section>
  );
};

export default Country;
