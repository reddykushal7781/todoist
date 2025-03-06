import { useEffect, useState } from "react";
import HomePage from "./Components/Pages/HomePage";
import { ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects, fetchTasks } from './redux/actionsFile'

function App() {
  const dispatch = useDispatch();

  const [defaultProject, setDefaultProject] = useState(null);
  const data = useSelector((state) => state.data);

  async function getData() {
    console.log('At the starting point');
    try {
      let projectsRes = await dispatch(fetchProjects());
      await dispatch(fetchTasks());
      
      let inboxProject = projectsRes.payload.find((ob) => {
        return ob.name == "Inbox";
      });
      if(inboxProject) setDefaultProject(() => inboxProject.id);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getData();
  }, [dispatch]);

  return (
    <>
      {!data.loading && (
        <>
          <HomePage defaultProject={defaultProject} />
          <ToastContainer />
        </>
      )}
    </>
  );
}

export default App;
