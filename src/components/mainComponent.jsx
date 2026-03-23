import React,{Component} from "react";
import Counter from "./counterComponent";

class Main extends Component{
    state = {
        counter:[
            {id:1,value:4},
            {id:2,value:0},
            {id:3,value:0}
        ]
    }

    render(){
        return (
            <div>
                {this.state.counter.map(c => (
                    <Counter key={c.id} value={c.value}/>
                ))}
            </div>
        )
    }
}

export default Main;