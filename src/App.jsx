import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {


const countries = [
    { name: "India", value: "IN", cities: ["Delhi", "Mumbai"] 
    },
    {
      name: "USA", value: "US", cities: ["New York", "Los Angeles"],
    },
    {
      name: "UK", value: "UK", cities: ["London", "Manchester"],
    },
  ];

  const [country, setCountry] = useState("IN");

  const selectedCountry = countries.find((c) => c.value === country);

  return( 
    <>
      <select onChange={(e) => {
        setCountry(e.target.value);
        console.log(e.target.value);
      }}>
        {countries.map((country, index) => (
          <option key={index} value={country.value}>{country.name}</option>
        ))}
      </select>

      <select>
        {
          selectedCountry.cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))
        }
      </select>
    </>
  )
}

export default App;
