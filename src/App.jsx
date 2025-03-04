import { useEffect, useState } from "react";
import HomePage from "./Components/Pages/HomePage";
import { fetchProjects } from "./apiCalls/ProjectAPICalls";
import { fetchTasks } from "./apiCalls/TasksAPICalls";
import { ToastContainer } from "react-toastify";
import { setProjects, setTasks, setLoading } from "./Redux/actions";
import { useDispatch, useSelector } from "react-redux";

function App() {
  const loading = useSelector((state) => state.data.loading);
  const dispatch = useDispatch();

  const [defaultProject, setDefaultProject] = useState(null);

  async function getData() {
    try {
      let projects = await fetchProjects();
      let allTasks = await fetchTasks();
      dispatch(setProjects(projects));
      dispatch(setTasks(allTasks));
      dispatch(setLoading());

      let defaultProjectName = projects.find((ob) => {
        return ob.name == "Inbox";
      });
      setDefaultProject(() => defaultProjectName.id);
    } catch (error) {
      console.log(error);
    }
    dispatch(setLoading());
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      {!loading && (
        <>
          <HomePage defaultProject={defaultProject} />
          <ToastContainer />
        </>
      )}
    </>
  );
}

export default App;
