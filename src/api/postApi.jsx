import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});

// ✅ Get all countries
export const getCountryData = () => {
  return api.get("/all?fields=name,population,region,capital,flags");
};

// ✅ Get single country by name
export const getCountryIndData = (name) => {
  return api.get(
    `/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`
  );
};

export default api;
