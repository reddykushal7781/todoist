import React, { useState } from 'react';
import { IoSearchOutline } from "react-icons/io5";
import ActiveProjectsDropDown from '../SecondPanelComponents/ActiveProjectsDropDown';
import ActiveProjects from './ActiveProjects';
import { GoPlus } from "react-icons/go";


const MyProjects = ({myProjects, setShowProjects, setSelectedProject, setAddProject, setCoordinates}) => {

    const [activeProjects, setActiveProjects] = useState(true);
    const [archivedProjects, setArchivedProjects] = useState(true);

  return (
    <>
        <div className="cont1 flex flex-col gap-[10px] mt-[50px]">
            <h1 className='text-[30px] font-bold'>My Projects</h1>
            <span className='text-gray-200'>Free Plan</span>
            <div className="relative">
                <IoSearchOutline className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                    type="text"
                    placeholder="Search Projects"
                    className="pl-8 w-[80%] h-[30px] border-[1px] border-gray-200 rounded-md"
                />
            </div>

            <div className="c2 flex justify-between">
                <ActiveProjectsDropDown setActiveProjects={setActiveProjects} setArchivedProjects={setArchivedProjects}/>

                {/* <GoPlus className='cursor-pointer text-[20px]'/> */}

                <GoPlus className='cursor-pointer text-[20px] mr-[10px]' onClick={(e) => {
                        e.stopPropagation();
                        setAddProject(true);
                
                        setCoordinates({
                            x: e.clientX, 
                            y: e.clientY
                        });
                
                    }}/>
            </div>

            {activeProjects && <div className='mt-[50px]'>
                <ActiveProjects myProjects={myProjects} setShowProjects={setShowProjects} setSelectedProject={setSelectedProject}/>
                </div>}
        </div>
    </>
  )
}

export default MyProjects