import React, { useEffect, useState } from 'react';
import { HiOutlinePlus } from "react-icons/hi2";
import { FaCirclePlus } from "react-icons/fa6";
import SingleTaskComponent from './SingleTaskComponent';



const SelectedProjectDetails = ({projects, selectedProject, allTasks, isEdit, setIsEdit, showModal12, refreshProjects, api, setCurTask}) => {

    // console.log(projects, selectedProject);
    const [item, setItem] = useState(null);
    const [curTasks, setCurTasks] = useState(null);
    const [loading, setLoading] = useState(true);

    function getTasksOfThisProject(){
        return allTasks.filter((ob) => ob.projectId == selectedProject);
    }

    function filterData(){
        return projects.filter((ob) => ob.id == selectedProject);
    }

    useEffect(() => {
        console.log('Shifted to the project with ID:', selectedProject)
        let data = filterData();
        let tasks = getTasksOfThisProject();
        setItem(data[0]);
        setCurTasks(tasks);
        setLoading(false);
    }, [selectedProject])

  return (
    <>
        {!loading && <div className='felx felx-col gap-[10px] mt-[50px] '>
            <h1 className='font-bold text-[30px]'>{item.name}</h1>

            <div onClick={(e) => {
                    setIsEdit(false)
                    showModal12(e);
                    // console.log('clicked');
                }}
             className="addItem flex gap-[10px] items-center hover:text-red-500 cursor-pointer">
                {/* <div > */}
                <HiOutlinePlus className='icon1'/>

                
                    <FaCirclePlus className='icon2 text-red-500'/>
                    <span className=''>Add Task</span>
                {/* </div> */}
                
            </div>

            {curTasks && <div className='mt-[20px]'>
                <SingleTaskComponent curTasks={curTasks} selectedProject={selectedProject} refreshProjects={refreshProjects} api={api} showModal12={showModal12} setIsEdit={setIsEdit} setCurTask={setCurTask}/>
            </div>}
        </div>}
    </>
  )
}

export default SelectedProjectDetails