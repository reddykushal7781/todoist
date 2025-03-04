import React, { useEffect, useState } from "react";
import { HiOutlinePlus } from "react-icons/hi2";
import { FaCirclePlus } from "react-icons/fa6";
import SingleTaskComponent from "./SingleTaskComponent";
import { toast } from "react-toastify";

import { deleteTask, closeTask, addTask } from "../apiCalls/TasksAPICalls";
import { setDeleteTask, setCloseTask, setAddTask } from "../Redux/actions";
import { useDispatch, useSelector } from "react-redux";

const SelectedProjectDetails = ({
  selectedProject,
  setIsEdit,
  showModal12,
  setCurTask,
  newTaskValue,
  setNewTaskValue,
  apiCallLoading,
  setApiCallLoading,
}) => {
  let projects = useSelector((state) => state.data.projects);
  let allTasks = useSelector((state) => state.data.tasks);

  const [item, setItem] = useState(null);
  const [curTasks, setCurTasks] = useState(null);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();

  function getTasksOfThisProject() {
    return allTasks.filter((ob) => ob.project_id == selectedProject);
  }

  function filterData() {
    return projects.filter((ob) => ob.id == selectedProject);
  }

  useEffect(() => {
    let data = filterData();
    let tasks = getTasksOfThisProject();
    setItem(data[0]);
    setCurTasks(tasks);
    setLoading(false);
  }, [selectedProject, allTasks]);

  async function handleDelete(id) {
    if (apiCallLoading) return;
    try {
      setApiCallLoading(true);
      await deleteTask(id);

      toast.success("Deleted the Task Successfully");

      dispatch(setDeleteTask(id));
    } catch (error) {
      toast.error("Error occured while Deleting the Task");
    } finally {
      setApiCallLoading(false);
    }
  }

  async function handleCheck(id) {
    if (apiCallLoading) return;
    try {
      setApiCallLoading(true);
      await closeTask(id);

      toast.success("Closed the Task Successfully");

      dispatch(setCloseTask(id));
    } catch (error) {
      toast.error("Error occured while Closing the Task");
    } finally {
      setApiCallLoading(false);
    }
  }

  async function handleShift(taskId, task, projectId) {
    if (apiCallLoading) return;
    try {
      setApiCallLoading(true);
      await deleteTask(taskId);
      dispatch(setDeleteTask(taskId));

      let res = await addTask({ ...task, project_id: projectId });
      dispatch(setAddTask(res));

      toast.success("Moved the Task Successfully");
    } catch (error) {
      toast.error("Error occured while Moving the Task");
    } finally {
      setApiCallLoading(false);
    }
  }

  return (
    <>
      {!loading && (
        <div className="felx felx-col gap-[10px] mt-[50px] ">
          <h1 className="font-bold text-[30px]">{item.name}</h1>

          <div
            onClick={(e) => {
              setIsEdit(false);
              showModal12(e);
            }}
            className="addItem flex gap-[10px] items-center hover:text-red-500 cursor-pointer"
          >
            <HiOutlinePlus className="icon1" />
            <FaCirclePlus className="icon2 text-red-500" />
            <span className="">Add Task</span>
          </div>

          {curTasks && (
            <div className="mt-[20px]">
              <SingleTaskComponent
                 
                projects={projects}
                curTasks={curTasks}
                selectedProject={selectedProject}
                showModal12={showModal12}
                setIsEdit={setIsEdit}
                setCurTask={setCurTask}
                handleDelete={handleDelete}
                handleCheck={handleCheck}
                handleShift={handleShift}
                newTaskValue={newTaskValue}
                setNewTaskValue={setNewTaskValue}
              />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default SelectedProjectDetails;
