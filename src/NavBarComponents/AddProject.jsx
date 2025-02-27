import React, { useState } from 'react';
import { LuHash } from "react-icons/lu";
import { TbCardsFilled } from "react-icons/tb";


const AddProject = ({setAddProject, showModal}) => {


  return (
    <>

        <div 
            onClick={() => setAddProject(false)}
        
            className="cont w-[300px] shadow-xl rounded-md ">
            <button onClick={showModal} className="edit flex hover:bg-gray-300 w-[100%] gap-[10px] h-[30px] items-center pl-[10px]">
                <LuHash/>
                <span>Add Project</span>
            </button>

            <button className="Delete flex hover:bg-gray-300 hover:bg-gray-300 w-[100%] gap-[10px] h-[30px] items-center pl-[10px]">
                <TbCardsFilled/>
                <span className='text-red-500'>Browse Templates</span>
            </button>
        </div>

    </>
  )
}

export default AddProject;

