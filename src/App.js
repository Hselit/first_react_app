import './App.css';
import React, { Component } from 'react';
import NavBarComponent from './components/navBarComponent';
import MainComponent from './components/mainComponent';


class App extends Component {
  state = {
    counter: [
      { id: 1, value: 4 },
      { id: 2, value: 0 },
      { id: 3, value: 0 }
    ]
  }


  resetCount = (counter) => {
    const counters = [...this.state.counter];
    const index = counters.indexOf(counter);
    counters[index].value = 0;
    this.setState({ counter: counters })
  }

  incrementCount = (counter) => {
    const counters = [...this.state.counter];
    const index = counters.indexOf(counter);
    counters[index].value++;
    this.setState({ counter: counters })
  }

  render() {
  return (
    <React.Fragment>
      <NavBarComponent counter={this.state.counter} />
      <main className='container'>
        <MainComponent
          counter={this.state.counter}
          onReset={this.resetCount}
          onIncrement={this.incrementCount}
        />
      </main>
    </React.Fragment>
  );
}

}

export default App;
