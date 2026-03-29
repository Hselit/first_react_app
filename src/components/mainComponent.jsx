import React,{Component} from "react";
import Counter from "./counterComponent";

class MainComponent extends Component{
    render(){
        return (
            <div>
                {this.props.counter.map(c => (
                    <Counter 
                        key={c.id} 
                        value={c.value}
                        onReset={this.props.onReset}
                        onIncrement={this.props.onIncrement}
                        counter={c}
                    />
                ))}
            </div>
        )
    }
}

export default MainComponent;