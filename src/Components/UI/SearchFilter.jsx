import React, { useState } from "react";

const SearchFilter = ({ countries, setFilteredCountries }) => {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  // handle search
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    filterCountries(value, region);
  };

  // handle region
  const handleRegion = (e) => {
    const value = e.target.value.toLowerCase();
    setRegion(value);
    filterCountries(search, value);
  };

  // filter logic
  const filterCountries = (searchValue, regionValue) => {
    const filtered = countries.filter((country) => {
      const name = country.name.common.toLowerCase();
      const reg = country.region.toLowerCase();
      return (
        name.includes(searchValue) &&
        (regionValue === "" || reg === regionValue)
      );
    });
    setFilteredCountries(filtered);
  };

  // sorting logic
  const sortAscending = () => {
    const sorted = [...countries].sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );
    setFilteredCountries(sorted);
  };

  const sortDescending = () => {
    const sorted = [...countries].sort((a, b) =>
      b.name.common.localeCompare(a.name.common)
    );
    setFilteredCountries(sorted);
  };

  return (
    <section className="section-searchFilter container">
      <div className="container-card">
        <input
          type="text"
          placeholder="Search for a country..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      <div className="container-card">
        <select value={region} onChange={handleRegion} className="select-section">
          <option value="">Filter by Region</option>
          <option value="africa">Africa</option>
          <option value="americas">Americas</option>
          <option value="asia">Asia</option>
          <option value="europe">Europe</option>
          <option value="oceania">Oceania</option>
        </select>
      </div>

      <div className="container-card">
        <button onClick={sortAscending}>A–Z ↑</button>
        <button onClick={sortDescending}>Z–A ↓</button>
      </div>
    </section>
  );
};

export default SearchFilter;
