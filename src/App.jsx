import { useEffect, useState } from 'react'
import Sample from './Components/Navbar';
import HomePage from './Pages/HomePage';

import { TodoistApi } from "@doist/todoist-api-typescript"



function App() {

  const api = new TodoistApi("6a04b225eb569f932b42b9b0a808831552319b4e");

  const [projects, setProjects] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getData(){
    setLoading(true);
      
    let projects = null;
    try {
      projects = await api.getProjects()
        
    } catch (error) {
      console.log(error)
    }

    setProjects(projects);
    setLoading(false);
  }


  useEffect(() => {
    
      getData();

  }, [])

  

  return (
    <>
      {!loading && <HomePage projects={projects["results"]} api={api} refreshProjects={getData}/>}
    </>
  )
}

// 6a04b225eb569f932b42b9b0a808831552319b4e

export default App
