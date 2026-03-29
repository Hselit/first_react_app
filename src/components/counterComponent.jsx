import React,{Component} from "react";

class Counter extends Component{
    render() {
        return (
            <div className="m-5">
                <span className={this.getClassName()}>{this.formatCount()}</span>
                <button onClick={() => this.props.onIncrement(this.props.counter)} className="btn btn-secondary m-2">Increment</button>
                <button onClick={() => this.props.onReset(this.props.counter)} className="btn btn-danger">Reset</button>
            </div>
        );
    }

    getClassName(){
        let className = 'badge m-2 badge-'
        className += this.props.counter.value === 0 ? "warning" : "primary";
        return className;
    }

    formatCount(){
        return (this.props.counter.value === 0) ? "Zero" : this.props.counter.value;
    }
}

export default Counter;