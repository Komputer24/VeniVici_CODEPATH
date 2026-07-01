import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_KEY = "live_dySelGnIR9aLfaULDsRodNDo47G3MVST4yQVT0qx4aEvw36ZOVyEQIh8BGQq5S2f";

function App() {
  const [cat, setCat] = useState(null);
  const [banList, setBanList] = useState([]);

  const fetchCat = async () => {
  try {
    let validCat = null;
    let attempts = 0;

    while (!validCat && attempts < 20) {
      attempts++;

      const response = await axios.get(
        "https://api.thecatapi.com/v1/images/search?limit=1&has_breeds=1",
        {
          headers: {
            "x-api-key": API_KEY,
          },
        }
      );

      console.log(response.data);

      if (!response.data.length) continue;

      const data = response.data[0];

      if (!data.breeds || data.breeds.length === 0) continue;

      const breed = data.breeds[0];

      const attributes = [
        breed.name,
        breed.origin,
        breed.life_span,
      ];

      const banned = attributes.some((attribute) =>
        banList.includes(attribute)
      );

      if (!banned) {
        validCat = {
          image: data.url,
          breed: breed.name,
          origin: breed.origin,
          lifespan: breed.life_span,
        };
      }
    }

    if (validCat) {
      setCat(validCat);
    } else {
      alert("Couldn't find a cat. Try again!");
    }
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};

  const addBan = (value) => {
    if (!banList.includes(value)) {
      setBanList([...banList, value]);
    }
  };

  const removeBan = (value) => {
    setBanList(
      banList.filter((item) => item !== value)
    );
  };

  return (
    <div className="App">

      <div className="discover">

        <h1>Veni Vici!</h1>

        <p>Discover random cats!</p>

        {cat && (
          <>
            <div className="attributes">
              <button onClick={() => addBan(cat.breed)}>
                {cat.breed}
              </button>

              <button onClick={() => addBan(cat.origin)}>
                {cat.origin}
              </button>

              <button onClick={() => addBan(cat.lifespan)}>
                {cat.lifespan} years
              </button>
            </div>

            <img
              src={cat.image}
              alt={cat.breed}
            />
          </>
        )}

        <button
          className="discoverButton"
          onClick={fetchCat}
        >
          Discover
        </button>

      </div>

      <div className="banList">

        <h2>Ban List</h2>

        <p>Click to remove</p>

        {banList.map((item) => (
          <button
            key={item}
            className="ban"
            onClick={() => removeBan(item)}
          >
            {item}
          </button>
        ))}

      </div>

    </div>
  );
}

export default App;