import { useEffect, useState } from "react";
import HomePage from "./Components/Pages/HomePage";
import { fetchProjects } from "./apiCalls/ProjectAPICalls";
import { fetchTasks } from "./apiCalls/TasksAPICalls";
import { ToastContainer, toast } from 'react-toastify';

function App() {
  const [projects, setProjects] = useState(null);
  const [allTasks, setAllTasks] = useState(null);
  const [loading, setLoading] = useState(true);
  const [defaultProject, setDefaultProject] = useState(null);

  async function getData() {
    setLoading(true);

    let projects = null;
    let allTasks = null;
    try {
      projects = await fetchProjects();
      allTasks = await fetchTasks();
      let defaultProjectName = projects.find((ob) => {
        return ob.name == "Inbox";
      });
      setDefaultProject(() => defaultProjectName.id);
    } catch (error) {
      console.log(error);
    }

    setProjects(projects);
    setAllTasks(allTasks);
    setLoading(false);
  }

  function updateProjects(pro) {
    let p = [...pro];
    setProjects(p);
  }

  function updateTasks(tasks) {
    let p = [...tasks];
    setAllTasks(p);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      {!loading && (
        <>
          <HomePage
          projects={projects}
          allTasks={allTasks}
          updateProjects={updateProjects}
          updateTasks={updateTasks}
          defaultProject={defaultProject}
        />
        <ToastContainer/>
        </>
        
      )}
    </>
  );
}

export default App;
