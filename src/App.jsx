import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [todosArr,settodosArr]=useState([
    "I want to learn React @5pm",
    "I want to eat snacks @6pm",
    "I want to sleep @7pm",
    "I want to wake up @8pm"
  ]);
  const [task, setTask] = useState("");
  const [updateIndex, setUpdateIndex] = useState(-1);

  function deleteTodo(index){
    let newArr =todosArr.filter((item, ind) => {
      if(index == ind){
        return false;
      }
        return true;
    
    });
    settodosArr(newArr);
  }
  let result = todosArr.map((item,ind)=>{
    return(
      <div className='todo' key={ind}>

        <h3>{item}</h3>

        <div className='btns'> 
        <button onClick={() => deleteTodo(ind)}>Delete</button>
         <button onClick={() => editTodo(ind)}>Edit</button>
      </div>
      </div>
    )
  });

  function addTodo(event){
    event.preventDefault();
    if(task.trim()==""){
      alert("please enter task");
      return;
    }
    let newArr=[...todosArr,task];
    settodosArr(newArr);
  }
  function getData(event){
    setTask(event.target.value);
  }

  function editTodo(index){
    setUpdateIndex(index);
setTask(todosArr[index]);
  }

  function update(event){
    event.preventDefault();
    if(task.trim()==""){
      alert("please fill the task");
      return;

    }
    let newArr = [...todosArr];
    newArr[updateIndex]=task;
    settodosArr(newArr);
  }

  return (
    <div>
      <div>
        {/* form */}
        <form className='form'>
          <input type="text" onChange={getData} value={task} className='todo-input'/>
          {
            updateIndex==-1?
             <button className='btn' onClick={addTodo}>Add</button>
             :
             <button className='update' onClick={update}>Update</button>
          }
    
            
         
        </form>
      </div>

      <div>
      {result}
      </div>
    </div>
  )
}


export default App
