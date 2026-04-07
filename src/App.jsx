import { useState, useEffect } from "react";
import AnimatedBackground from "./Animatedbackground";
import "./App.css";

const pokemonList = [
  { id: 4, name: "Charmander", type: "fire" },
  { id: 7, name: "Squirtle", type: "water" },
  { id: 11, name: "Metapod", type: "bug" },
  { id: 12, name: "Butterfree", type: "flying" },
  { id: 25, name: "Pikachu", type: "electric" },
  { id: 39, name: "Jigglypuff", type: "normal" },
  { id: 94, name: "Gengar", type: "poison" },
  { id: 133, name: "Eevee", type: "normal" },
];

function pokeImg(id) {
  return `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${String(id).padStart(3, "0")}.png`;
}

export default function App() {
  const [team, setTeam] = useState([]);

  // Load
  useEffect(() => {
    try {
      const saved = localStorage.getItem("team");
      if (saved) setTeam(JSON.parse(saved));
    } catch {
      setTeam([]);
    }
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem("team", JSON.stringify(team));
  }, [team]);

  const addPokemon = (pokemon) => {
    setTeam((prev) => {
      if (prev.some((p) => p.id === pokemon.id)) return prev;
      if (prev.length >= 6) return prev;
      return [...prev, { ...pokemon, count: 1 }];
    });
  };

  const removePokemon = (id) => {
    setTeam((prev) => prev.filter((p) => p.id !== id));
  };

  const inc = (id) => {
    setTeam((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, count: p.count + 1 } : p
      )
    );
  };

  const dec = (id) => {
    setTeam((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, count: Math.max(1, p.count - 1) }
          : p
      )
    );
  };

  const total = team.reduce((sum, p) => sum + p.count, 0);

  return (
    <AnimatedBackground>
      <div className="app">

        {/* TITLE */}
        <h1>Pokémon Team Manager</h1>

        {/* GRID */}
        <div className="pokemon-grid">
          {pokemonList.map((p) => {
            const added = team.some((t) => t.id === p.id);

            return (
              <div key={p.id} className="pokemon-card">
                <img src={pokeImg(p.id)} alt={p.name} />
                <p>{p.name}</p>
                <p>{p.type}</p>

                <button
                  type="button"
                  onClick={() => addPokemon(p)}
                  disabled={added}
                >
                  {added ? "Added ✓" : "Add"}
                </button>
              </div>
            );
          })}
        </div>

        {/* TEAM SECTION */}
        <div className="team-section">
          <h2>Your Team</h2>

          {team.length === 0 ? (
            <p className="empty">No Pokémon yet</p>
          ) : (
            <>
              <div className="team-list">
                {team.map((p) => (
                  <div key={p.id} className="team-row">
                    <img src={pokeImg(p.id)} alt={p.name} width={30} />

                    <span>{p.name}</span>

                    <button onClick={() => dec(p.id)}>-</button>
                    <span>{p.count}</span>
                    <button onClick={() => inc(p.id)}>+</button>

                    <button onClick={() => removePokemon(p.id)}>
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <h3>Total: {total}</h3>
            </>
          )}
        </div>

      </div>
    </AnimatedBackground>
  );
}