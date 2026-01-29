import React from 'react';
import './App.css';

class StarWars extends React.Component {
  constructor() {
    super()
    this.state = {
      image: null,
      name: null,
      height: null,
      mass: null,
      gender: null,
      homeworld: null,
      affiliations:[],
      loadedCharacter: false,
    }
  }

  getCharacter() {
    const randomId = Math.round(Math.random() * 88) + 1
    const url = `https://akabab.github.io/starwars-api/api/id/${randomId}.json`
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        this.setState({
          image: data.image,
          name: data.name,
          height: data.height,
          mass: data.mass,
          gender: data.gender,
          homeworld: data.homeworld,
          affiliations: data.affiliations,
          loadedCharacter: true,
        })
      })
  }
  render() {
    return (
      <div className="card">
        {
          this.state.loadedCharacter &&
          <div>
            <img src={this.state.image} alt={this.state.name} />
            <h1>{this.state.name}</h1>
            <div className="row">
              <p>Height: {this.state.height}</p>
              <p>Mass: {this.state.mass}</p>
              <p>Gender: {this.state.gender}</p>
              <p>Homeworld: {this.state.homeworld}</p>
            </div>
            <ul>
              Affiliations:
              {
                this.state.affiliations.map((affiliation, index) => (
                  <li key={index}>{affiliation}</li>
                ))
              }
            </ul>
          </div>
        }
         <button onClick={() => this.getCharacter()}>Get Random Character</button>
      </div>
    );
  }
}

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <StarWars />
      </header>
    </div>
  );
}

export default App;

