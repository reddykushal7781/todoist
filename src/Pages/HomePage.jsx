import React, { useState, useEffect, use } from 'react';
import Sample from '../Components/Navbar';
import { Button, Splitter } from 'antd';
import Navbar from '../Components/Navbar';
import { PiHash } from "react-icons/pi";
import { BiDotsHorizontalRounded } from "react-icons/bi";
import ModifyProject from '../NavBarComponents/ModifyProject';

import MyProjects from '../Components/MyProjects';
import SelectedProjectDetails from '../Components/SelectedProjectDetails';
import AddProject from '../NavBarComponents/AddProject';

import { RxDotFilled } from "react-icons/rx";

import { Modal } from 'antd';
import { Select } from 'antd';
import { CiBoxList } from "react-icons/ci";
import { CiViewBoard } from "react-icons/ci";
import { IoCalendarOutline } from "react-icons/io5";



const HomePage = ({projects, updateProjects, api, refreshProjects, allTasks, updateTasks}) => {

  const [myProjects, setMyProjects] = useState([]);
  const [myFav, setMyFav] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggleOn, setToggleOn] = useState(true);
  const [displayModify, setDisplayModify] = useState(false);
  const [addProject, setAddProject] = useState(false);
  // const [openAddProjectModel, setOpenAddProjectModel] = useState()
  const [curProject, setCurProject] = useState({'id':'6MQ9CmX4F7pqWC7W', 'isFavorite': false});
  const [coordinates, setCoordinates] = useState({});

  const [event, setEvent] = useState(-1);


  // For Projects page 
  const [showProjects, setShowProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState('6MQ9CmX4F7pqWC7W');
  // 6MQ9CmX4F7pqWC7W


  // For adding a Project
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState('charcoal');
  const [addIsFav, setAddIsFav] = useState(false);
  const [workspace, setWorkspace] = useState('myPro');
  const [newProjectData, setNewProjectData] = useState({
    'name' : '',
    'color': '',
    'viewStyle': 'list',
    'isFavorite': false
  });


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen1, setIsModalOpen1] = useState(false);

  const [clickedEdit, setClickedEdit] = useState(false);

  const [isEdit, setIsEdit] = useState(false);

  const [newTaskValue, setNewTaskValue] = useState({content: '', description: '', project_id: curProject.id});

  const [curTask, setCurTask] = useState(null);




  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".cont")) {
        setDisplayModify(false);
        setAddProject(false);
      }
    };
  
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);


  function handleClick(e, isFavorite){
    if(e.target.parentElement.id !== ''){
      
      e.stopPropagation();
      // setIsEdit(true);
      setCurProject(
        {
          'id': e.target.parentElement.id,
          'isFavorite' : isFavorite
        });
      setCoordinates({
        x: e.clientX, 
        y: e.clientY
      })

      setDisplayModify(true);
    }
  }




  useEffect(() => {
    let fav = [];
    let pro = projects.reduce((acc, ob) => {
      let item = {
        key: ob.id,
        label: <div className='flex'>{ob.name}
        {/* <BiDotsHorizontalRounded/> */}
        </div>,
        icon: <PiHash style={{color: ob.color}}/>,
        extra: <span className='text-[20px]' id={ob.id} onClick={(e) => handleClick(e, ob.isFavorite)}>{ob.name == 'Inbox' ? 0 : <BiDotsHorizontalRounded/>}</span>,
      }


      if(ob.isFavorite){
        fav.push(item);
      }
      acc.push(item);
      
      return acc;

    }, []);

    setMyProjects(pro);
    setMyFav(fav);

    setLoading(false);


  }, [projects])



  function handleToggle(){
    setToggleOn(prev => !prev);
  }

  function setDisplayModify1(){
    setDisplayModify(false);
    // setIsModalOpen(true);
    
  }


  
  
      const showModal = (e) => {
          e.stopPropagation();
          setIsModalOpen(true);
          
      };
      const handleOk = () => {
          setIsModalOpen(false);
          console.log('Submitted, Changing data', clickedEdit);
          if(!clickedEdit){
            setEvent(4);
          }
          else setEvent(5);

          setTimeout(() => {
            check();
          }, 0 );

      };
      const handleCancel = () => {
          setIsModalOpen(false);
      };

      const isFormValid = name.trim() !== '';

      const handleSubmit = () => {
        if (isFormValid) {
          handleOk(); 
        }
      };

      

    const colorOptions = [
        { label: 'Charcoal', value: 'charcoal', icon: 'text-gray-300' },
        { label: 'Blue', value: 'blue', icon: 'text-blue-500' },
        { label: 'Red', value: 'red', icon: 'text-red-500' },
        { label: 'Lavender', value: 'lavender', icon: 'text-black' },
        { label: 'Orange', value: 'orange', icon: 'text-orange-500' },
        { label: 'Grape', value: 'grape', icon: 'text-purple-500' },
    ];



    async function check() {
        

      console.log('Inside the useEffect', event, curProject.id);

      let id = curProject.id;

      if(id){

        if(event == 1){

          try {
            await api.updateProject(id, { is_favorite: "false" })

            let updated = projects.map((ob) => {
                
                if(ob.id == curProject.id){
                  ob.isFavorite = false;
                }
                return ob;
            })
            updateProjects(updated);
            
          } catch (error) {
            console.error(error);
          }

        }
        else if(event == 2){

          try {
            await api.updateProject(id, { is_favorite: "true" }) 

            let updated = projects.map((ob) => {
                
                if(ob.id == curProject.id){
                  ob.isFavorite = true;
                }
                return ob;
            })
            updateProjects(updated);
            
          } catch (error) {
            console.error(error);
          }
          
        }
        else if(event == 3){

          try {
            api.deleteProject(id)

            let updated = projects.map((ob) => {
                
                if(ob.id == curProject.id){
                  return null;
                }
                return ob;
            }).filter(Boolean);
            updateProjects(updated);
            
          } catch (error) {
            console.error(error);
          }
          
        }

        else if(event == 5 && isFormValid){

          try {

            await api.updateProject(id, { name: name, is_favorite: addIsFav ? "true" : "false",
              color: selectedColor });


            let updated = projects.map((ob) => {
                
                if(ob.id == curProject.id){
                  ob.name = name;
                  ob.isFavorite = addIsFav;
                  ob.color = selectedColor;
                }
                return ob;
            })
            updateProjects(updated);

            
          } catch (error) {
            
            console.error(error)
          }
          
        }

        
        
        // refreshProjects();

      }

      if(event == 4){
        console.log('Adding new Project', selectedColor, name, addIsFav);

        try {

          let res = await api.addProject({ name: name
            , is_favorite: addIsFav ? "true" : "false",
             color: selectedColor
            });

            console.log(res);
          
          
            let update = [...projects, res]
            updateProjects(update);


        } catch (error) {
          console.error(error);
        }

        setName('');
        

        // refreshProjects();
      }


    }


    useEffect(() => {

      if(event != -1){
        check();
        setEvent(-1);
      }
    
    }, [event]);


    const showModal12 = (e) => {
      setIsModalOpen1(true);
    };
  
    const handleOk12 = () => {

      setIsModalOpen1(false);
    };
  
    const handleCancel12 = () => {
      setIsModalOpen1(false);
    };

    async function editProject(){
        let res = await api.updateTask(curTask, newTaskValue);

        let update = allTasks.map((ob) => {
          if(ob.id == curTask){
            return res;
          }
          return ob;
        })
        updateTasks(update);
        setIsModalOpen1(false);
        
        // refreshProjects();
    }

    async function handleClick12(){
        if(newTaskValue.name == '' || newTaskValue.description == '') return;

        if(isEdit){

          console.log('clicked the submit', curTask);

          editProject();
        }
        else{
          try {
            let res = await api.addTask(newTaskValue);

            let result = [...allTasks, res];
            updateTasks(result);
            setIsModalOpen1(false);

            // refreshProjects();
          } catch (error) {
            console.error(error)
          }
        }
        
        
    }

    useEffect(() => {
      if(clickedEdit){
        const editCurProject = projects.find((ob) => ob.id == curProject.id);
        if(editCurProject != null){

          setName(editCurProject.name);
          setSelectedColor(editCurProject.color);
          setAddIsFav(editCurProject.isFavorite);
        }
      }
      
      setClickedEdit(false);
    }, [clickedEdit])

    if(isEdit){
      const editCurTask = allTasks.find((ob) => ob.id == curTask.id);

      if(editCurTask != null){

        console.log('here we are')
        setNewTaskValue(() => {return {
          content: editCurTask.content, description: editCurTask.description, project_id: curProject.id
        }})
      }
    }

    


  return (
    <>
      {!loading && <Splitter
          style={{
            height: '100vh',
            boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
          }}
        >
        {toggleOn && <Splitter.Panel min='15%' max='35%' defaultSize='30%' style={{backgroundColor:'#fcfaf8'}}>

          <Navbar handleToggle={handleToggle} projects={projects} toggleOn={toggleOn} myProjects={myProjects} myFav={myFav} setShowProjects={setShowProjects} setSelectedProject={setSelectedProject} setAddProject={setAddProject} setCoordinates={setCoordinates} curProject={curProject} isEdit={isEdit} setIsEdit={setIsEdit} api={api} refreshProjects={refreshProjects} showModal12={showModal12}/> 

          {displayModify && 
            <div style={{transform : `translate(${coordinates.x+ 50}px, ${coordinates.y - 100}px)`}}
              className='fixed top-0 left-0 bg-white'>
                <ModifyProject isFav={curProject.isFavorite} setDisplayModify1={setDisplayModify1} setEvent={setEvent} showModal={showModal} setClickedEdit={setClickedEdit} />
            </div>}

          {addProject && 
            <div style={{transform : `translate(${coordinates.x+ 50}px, ${coordinates.y}px)`}}
              className='fixed top-0 left-0 bg-white'>
                <AddProject setAddProject={setAddProject} showModal={showModal}/>  
            </div>}
              
          <Modal title="Basic Modal" open={isModalOpen} onOk={handleSubmit} onCancel={handleCancel} okButtonProps={{ disabled: !isFormValid }}>

            <form onSubmit={(e) => e.preventDefault()}>
              <div>
                <label>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border p-1 w-full"
                  required
                />
              </div>

              <div className="mt-4">
                <label>Color</label>
                <Select
                  value={selectedColor}
                  onChange={setSelectedColor}
                  className='w-full'
                >
                  {colorOptions.map((option) => (
                    <Select.Option key={option.value} value={option.value}>

                      <div className="flex items-center gap-2">
                        <RxDotFilled style={{ color: option.value }} />
                        {option.label}
                      </div>

                    </Select.Option>
                  ))}
                </Select>
              </div>

              <div className="mt-4">
                <label>Workspace</label>
                <Select value={workspace} onChange={setWorkspace} className='w-full'>
                  <Select.Option value="myPro">My Projects</Select.Option>
                  <Select.Option value="addPro">+ Add Team Workspace</Select.Option>
                </Select>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <input type="checkbox" id="favorite" onChange={(e) => setAddIsFav(e.target.checked)} checked={addIsFav}/>
                <label htmlFor="favorite">Add to Favorites</label>
              </div>

              <div className="flex gap-2 w-full flex-col p-1">
                <label className="font-semibold">View</label>
                <div className="w-full bg-gray-100 flex justify-between rounded-md">
                  <div
                    className={`w-1/3 flex flex-col justify-center items-center p-2 cursor-pointer m-1 ${
                      newProjectData.viewStyle === "list"
                        ? "bg-white rounded-lg"
                        : ""
                    }`}
                    onClick={() => {
                      setNewProjectData((prev) => {
                        return { ...prev, viewStyle: "list" };
                      });
                    }}
                  >
                    <CiBoxList size={18} />
                    <div>List</div>
                  </div>
                  <div
                    className={`w-1/3 flex flex-col justify-center items-center p-2 cursor-pointer m-1 ${
                      newProjectData.viewStyle === "board"
                        ? "bg-white rounded-lg"
                        : ""
                    }`}
                    onClick={() => {
                      setNewProjectData((prev) => {
                        return { ...prev, viewStyle: "board" };
                      });
                    }}
                  >
                    <CiViewBoard size={18} />
                    <div>Board</div>
                  </div>
                  <div className="w-1/3 flex flex-col justify-center items-center p-2 cursor-not-allowed">
                    <IoCalendarOutline size={18} />
                    <div>Calender</div>
                  </div>
                </div>
              </div>
            </form>
                              
          </Modal>

        </Splitter.Panel>}



        <Splitter.Panel className='flex justify-center'>

          <button onClick={() => handleToggle()} hidden={toggleOn} className="toggleSideBar">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M19 4.001H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-12a2 2 0 0 0-2-2Zm-15 2a1 1 0 0 1 1-1h4v14H5a1 1 0 0 1-1-1v-12Zm6 13h9a1 1 0 0 0 1-1v-12a1 1 0 0 0-1-1h-9v14Z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          {showProjects && selectedProject == null && <div className='w-[60%]'>
              <MyProjects myProjects={myProjects} setShowProjects={setShowProjects} setSelectedProject={setSelectedProject} setAddProject={setAddProject} setCoordinates={setCoordinates}/>
          </div>}

          {selectedProject!=null && <div className='w-[60%]'>
                <SelectedProjectDetails projects={projects} selectedProject={selectedProject} allTasks={allTasks} isEdit={isEdit} setIsEdit={setIsEdit} showModal12={showModal12} refreshProjects={refreshProjects} api={api} setCurTask={setCurTask} updateTasks={updateTasks}/>
          </div>}

          <Modal open={isModalOpen1} onOk={handleOk12} onCancel={handleCancel12} mask={false} footer={[
            <Button key="cancel" onClick={handleCancel12} className="bg-gray-200">
              Cancel
            </Button>,
          
            <Button
                key="add"
                onClick={handleClick12}
                className={`bg-[#dc4d3f] text-white ${
                  newTaskValue.content.length > 0 ? "opacity-100" : "opacity-40"
                } hover:bg-[#c13225]`}
              >
                {isEdit ? "Update Task" : "Add task"}
              </Button>,
            ]}>

              {console.log(isEdit)}


            <div className='flex flex-col'>

              <input type="text" placeholder='Go to market Saturday Morning' className='placeholder-font-bold text-xl outline-none' value={newTaskValue.content} onChange={(e) => {
                setNewTaskValue((prev) => {
                  return {...prev, content: e.target.value}
                })
              }}/>

              <input type="text" placeholder='Description' className='text-sm outline-none' value={newTaskValue.description} onChange={(e) => {
                setNewTaskValue((prev) => {
                  return {...prev, description: e.target.value}
                })
              }}/>

              <hr />

              <div className='absolute bottom-5'>
                
                <Select
                  value={selectedProject}
                  onChange={(e) => {
                    setNewTaskValue((prev) => {
                      console.log(e);
                      return { ...prev, projectId: e };
                    });
                  }}
                  style={{
                    width: 120,
                  }}
                  options={projects.map((project) => {
                    return { value: project?.id, label: project?.name };
                  })}
                />
              </div>

            </div>

       
        

          </Modal>


        </Splitter.Panel>
        
      </Splitter>}
    </>
  )
}

export default HomePage;