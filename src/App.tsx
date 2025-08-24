
import { useState } from "react"
import InputField from "./components/InputField"
import type { Task } from "./model.ts";

function App() {

  const [todo, setTodo] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([]);

  
  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
  }

  return (
    <>
       <div className="container flex flex-col justify-center mt-20 items-center">
        <h1 className="text-white text-3xl mb-9 text-center tracking-tight font-bold">
          Taskify
        </h1>
        <div>
          <InputField todo={todo} setTodo={setTodo} handleAdd={handleAdd}  />
        </div>
      </div>
    </>
  )
}

export default App
