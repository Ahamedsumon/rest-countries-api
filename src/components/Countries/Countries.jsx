import { use } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const countriesData = use(countriesPromise);
  const { countries } = countriesData;
  //   console.log(countries);
  return (
    <div>
      <h1>In The Countries: {countries.length}</h1>
      <h3>Visited Country: </h3>
      <div className="countres">
        {countries.map((country) => (
          <Country key={country.ccn3.ccn3} country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
