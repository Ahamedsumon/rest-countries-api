import { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);
  const handleVisitedCountries = (country) => {
    const newCountry = [...visitedCountries, country];
    setVisitedCountries(newCountry);
  };
  const handleVisitedFlags = (flag) => {
    const newFlag = [...visitedFlags, flag];
    setVisitedFlags(newFlag);
  };
  console.log(visitedFlags);

  const countriesData = use(countriesPromise);
  const { countries } = countriesData;
  //   console.log(countries);
  return (
    <div>
      <h1>My Visited Countries: {countries.length}</h1>
      <h3>Visited Country: {visitedCountries.length}</h3>
      <ol>
        {visitedCountries.map((country) => (
          <li key={country.ccn3.ccn3}>{country.name.common}</li>
        ))}
      </ol>
      <div className="visited-flags-container">
        {visitedFlags.map((flag, index) => (
          <img key={index} src={flag}></img>
        ))}
      </div>
      <div className="countres">
        {countries.map((country) => (
          <Country
            key={country.ccn3.ccn3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
            handleVisitedFlags={handleVisitedFlags}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
