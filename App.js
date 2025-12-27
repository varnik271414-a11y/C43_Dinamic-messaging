import React,{Component} from "react";
import './App.css'
class LifecycleDemo extends Component{
  constructor(props){
    super(props);
      this.state={
        messages:[],
        currentIndex:0
      };
    }
    componentDidMount(){
      const messages=["Hello","I am learning react life cycle methods","Lets learn react together"];
      this.setState({messages});
      this.timerID=setInterval(()=>{
        this.setState(prevState=>({
          currentIndex:(prevState.currentIndex+1)%messages.length
        }));
      },4000);
    }
     componentWillUnmount(){
      clearInterval(this.timerID);
      console.log('componentUnmounted');
     }
     render(){
      const{messages,currentIndex}=this.state;
      return(
        <div className="container">
          <div className="message">
            {messages[currentIndex]}
          </div>
        </div>
      );

     }
  }
export default LifecycleDemo;

