import React,{Component} from "react";

class Counter extends Component{
    state = {
        count: this.props.value
    }
    render() {
        return (
            <div className="m-5">
                <span className={this.getClassName()}>{this.formatCount()}</span>
                <button onClick={this.incrementCount} className="btn btn-secondary m-2">Increment</button>
                <button onClick={this.resetCount} className="btn btn-danger">Reset</button>
            </div>
        );
    }

    resetCount = () =>{
        this.setState({count: 0})
    }

    incrementCount = () =>{
        this.setState({count: this.state.count + 1})
    }

    getClassName(){
        let className = 'badge m-2 badge-'
        className += this.state.count === 0 ? "warning" : "primary";
        return className;
    }

    formatCount(){
        return (this.state.count === 0) ? "Zero" : this.state.count;
    }
}

export default Counter;