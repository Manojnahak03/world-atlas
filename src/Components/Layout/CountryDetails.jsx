import { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryIndData } from "../../api/postApi";
import Loader from "../UI/Loader";

const CountryDetails = () => {
  const { id } = useParams();
  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    startTransition(async () => {
      try {
        const res = await getCountryIndData(id);
        if (res.status === 200) {
          setCountry(res.data[0]);
        }
      } catch (error) {
        console.error("Error fetching country details:", error);
      }
    });
  }, [id]);

  if (isPending || !country) return <Loader />;

  const {
    name,
    capital,
    population,
    region,
    subregion,
    tld,
    currencies,
    languages,
    flags,
  } = country;

  return (
    <section className="card country-details-card container">
      <div className="container-card bg-white-box">
        <div className="country-image grid grid-two-cols">
          <div>
            <img
              src={flags?.svg}
              alt={flags?.alt || name?.common}
              className="flag-image"
            />
          </div>

          <div className="country-content">
            <h2 className="card-title">{name.common}</h2>

            <div className="infoContainer">
              <p>
                <span className="card-description">Capital:</span>{" "}
                {capital?.[0]}
              </p>
              <p>
                <span className="card-description">Population:</span>{" "}
                {population.toLocaleString()}
              </p>
              <p>
                <span className="card-description">Region:</span> {region}
              </p>
              <p>
                <span className="card-description">Subregion:</span> {subregion}
              </p>
              <p>
                <span className="card-description">Top Level Domain:</span>{" "}
                {tld?.[0]}
              </p>
              <p>
                <span className="card-description">Currencies:</span>{" "}
                {currencies
                  ? Object.values(currencies)
                      .map((c) => c.name)
                      .join(", ")
                  : "N/A"}
              </p>
              <p>
                <span className="card-description">Languages:</span>{" "}
                {languages ? Object.values(languages).join(", ") : "N/A"}
              </p>
            </div>
          </div>
        </div>

        <div className="country-card-backBtn">
          <NavLink to="/country" className="backBtn">
            <button>Go Back</button>
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default CountryDetails;
