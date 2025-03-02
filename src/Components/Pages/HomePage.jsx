import { useState, useEffect } from "react";
import { Button, Splitter, Modal, Select } from "antd";
import Navbar from "../NavBarComponents/Navbar.jsx";
import { PiHash } from "react-icons/pi";
import { BiDotsHorizontalRounded } from "react-icons/bi";
import ModifyProject from "../NavBarComponents/ModifyProject";
import MyProjects from "../MyProjects";
import SelectedProjectDetails from "../SelectedProjectDetails";
import AddProject from "../NavBarComponents/AddProject";
import { RxDotFilled } from "react-icons/rx";
import { CiBoxList, CiViewBoard } from "react-icons/ci";
import { IoCalendarOutline } from "react-icons/io5";

import {
  addAProject,
  updateProject,
  deleteProject,
} from "../../apiCalls/ProjectAPICalls.jsx";
import { addTask, updateTask } from "../../apiCalls/TasksAPICalls.jsx";

import { toast } from "react-toastify";
import { colorOptions } from "../../assets/ColorOptionsForCreatinfNewProject.jsx";
import { VscSplitHorizontal } from "react-icons/vsc";

const HomePage = ({
  projects,
  updateProjects,
  allTasks,
  updateTasks,
  defaultProject,
}) => {
  const [myProjects, setMyProjects] = useState([]);
  const [myFav, setMyFav] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggleOn, setToggleOn] = useState(true);
  const [displayModify, setDisplayModify] = useState(false);
  const [addProject, setAddProject] = useState(false);
  const [curProject, setCurProject] = useState({
    id: defaultProject,
    is_favorite: false,
  });
  const [coordinates, setCoordinates] = useState({});
  const [event, setEvent] = useState(-1);
  const [showProjects, setShowProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState(defaultProject);
  const [name, setName] = useState("");
  const [selectedColor, setSelectedColor] = useState("charcoal");
  const [addIsFav, setAddIsFav] = useState(false);
  const [workspace, setWorkspace] = useState("myPro");
  const [newProjectData, setNewProjectData] = useState({
    name: "",
    color: "",
    viewStyle: "list",
    isFavorite: false,
  });
  const [apiCallLoading, setApiCallLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen1, setIsModalOpen1] = useState(false);
  const [clickedEdit, setClickedEdit] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [newTaskValue, setNewTaskValue] = useState({
    content: "",
    description: "",
    project_id: selectedProject,
  });
  const [curTask, setCurTask] = useState(null);
  const [selectedProjectForAddingTask, setSelectedProjectForAddingTask] =
    useState(selectedProject);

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

  function handleClick(e, isFavorite) {
    if (e.target.parentElement.id !== "") {
      e.stopPropagation();
      setCurProject({
        id: e.target.parentElement.id,
        is_favorite: isFavorite,
      });
      setCoordinates({
        x: e.clientX,
        y: e.clientY,
      });

      setDisplayModify(true);
    }
  }

  useEffect(() => {
    let fav = [];
    let pro = projects.reduce((acc, ob) => {
      let item = {
        key: ob.id,
        label: <div className="flex">{ob.name}</div>,
        icon: <PiHash style={{ color: ob.color }} />,
        extra: (
          <span
            className="text-[20px]"
            id={ob.id}
            onClick={(e) => handleClick(e, ob.is_favorite)}
          >
            {ob.name == "Inbox" ? 0 : <BiDotsHorizontalRounded />}
          </span>
        ),
      };

      if (ob.is_favorite) {
        fav.push(item);
      }
      acc.push(item);

      return acc;
    }, []);

    setMyProjects(pro);
    setMyFav(fav);

    setLoading(false);
  }, [projects]);

  function handleToggle() {
    setToggleOn((prev) => !prev);
  }

  function setDisplayModify1() {
    setDisplayModify(false);
  }

  const showModal = (e) => {
    e.stopPropagation();
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
    if (!clickedEdit) {
      setEvent(4);
    } else {
      setClickedEdit(() => false);
      setEvent(5);
    }
  };
  const handleCancel = () => {
    setIsModalOpen(false);
    setName("");
    setSelectedColor("charcoal");
    setAddIsFav("false");
  };

  const isFormValid = name.trim() !== "";
  const handleSubmit = () => {
    if (apiCallLoading) return;
    if (isFormValid) {
      handleOk();
    }
  };

  async function check() {
    let id = curProject.id;

    if (id) {
      if (event == 1) {
        try {
          await updateProject(id, { is_favorite: "false" });

          toast.success("Removed from Favorites Successfully");
          let updated = projects.map((ob) => {
            if (ob.id == curProject.id) {
              ob.is_favorite = false;
            }
            return ob;
          });
          updateProjects(updated);
        } catch (error) {
          toast.error(
            "Error occured while Removing the project from Favorites"
          );
        }
      } else if (event == 2) {
        try {
          await updateProject(id, { is_favorite: "true" });

          toast.success("Added to Favorites Successfully");

          let updated = projects.map((ob) => {
            if (ob.id == curProject.id) {
              ob.is_favorite = true;
            }
            return ob;
          });
          updateProjects(updated);
        } catch (error) {
          toast.error("Error occured while Adding project to the Favorites");
        }
      } else if (event == 3) {
        try {
          await deleteProject(id);

          toast.success("Deleted the project Successfully");

          let updated = projects
            .map((ob) => {
              if (ob.id == curProject.id) {
                return null;
              }
              return ob;
            })
            .filter(Boolean);
          updateProjects(updated);
        } catch (error) {
          toast.error("Error occured while deleting the project");
        }
      } else if (event == 5 && isFormValid) {
        try {
          setApiCallLoading(true);
          await updateProject(id, {
            name: name,
            is_favorite: addIsFav ? "true" : "false",
            color: selectedColor,
          });

          toast.success("Edited the Project Successfully");

          let updated = projects.map((ob) => {
            if (ob.id == curProject.id) {
              ob.name = name;
              ob.is_favorite = addIsFav;
              ob.color = selectedColor;
            }
            return ob;
          });

          updateProjects(updated);
        } catch (error) {
          toast.error("Error occured while Updating the project details");
        } finally {
          setApiCallLoading(false);
        }
      }
    }

    if (event == 4) {
      try {
        setApiCallLoading(true);
        let res = await addAProject({
          name: name,
          is_favorite: addIsFav ? "true" : "false",
          color: selectedColor,
        });

        toast.success("Added the project Successfully");

        let update = [...projects, res];
        updateProjects(update);
      } catch (error) {
        toast.error("Error occured while Creating the project");
      } finally {
        setApiCallLoading(false);
      }
      setName("");
    }
  }

  useEffect(() => {
    if (event != -1) {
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

  async function editTask() {
    try {
      setApiCallLoading(true);
      let res = await updateTask(curTask, newTaskValue);

      toast.success("Updated the Task Successfully");

      let update = allTasks.map((ob) => {
        if (ob.id == curTask) {
          return res;
        }
        return ob;
      });
      updateTasks(update);
    } catch (error) {
      toast.error("Error occured while Updating Task");
    } finally {
      setApiCallLoading(false);
    }

    setIsModalOpen1(false);
    setIsEdit(false);
  }

  async function handleClick12() {
    if (
      newTaskValue.name == "" ||
      newTaskValue.description == "" ||
      apiCallLoading
    )
      return;

    setIsModalOpen1(false);
    if (isEdit) {
      editTask();
    } else {
      try {
        setApiCallLoading(true);
        let res = await addTask(newTaskValue);

        toast.success("Added the Task Successfully");

        let result = [...allTasks, res];
        updateTasks(result);
        setIsModalOpen1(false);
      } catch (error) {
        toast.error("Error occured while Adding the Task");
      } finally {
        setApiCallLoading(false);
      }
    }

    setNewTaskValue(() => ({
      content: "",
      description: "",
      project_id: selectedProjectForAddingTask,
    }));
  }

  useEffect(() => {
    if (clickedEdit) {
      const editCurProject = projects.find((ob) => ob.id == curProject.id);
      if (editCurProject != null) {
        setName(editCurProject.name);
        setSelectedColor(editCurProject.color);
        setAddIsFav(editCurProject.is_favorite);
      }
    } else {
      setName("");
      setSelectedColor("charcoal");
      setAddIsFav(false);
    }

    if (isEdit) {
      const editCurTask = allTasks.find((ob) => ob.id == curTask);

      if (editCurTask != null) {
        setNewTaskValue(() => {
          return {
            content: editCurTask.content,
            description: editCurTask.description,
            project_id: selectedProjectForAddingTask,
          };
        });
      }
    } else {
      setNewTaskValue({
        content: "",
        description: "",
        project_id: selectedProject,
      });
    }
  }, [clickedEdit, isEdit, curProject]);

  return (
    <>
      {!loading && (
        <Splitter
          style={{
            height: "100vh",
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          {toggleOn && (
            <Splitter.Panel
              min="15%"
              max="35%"
              defaultSize="30%"
              style={{ backgroundColor: "#fcfaf8" }}
            >
              <Navbar
                handleToggle={handleToggle}
                myProjects={myProjects}
                myFav={myFav}
                setShowProjects={setShowProjects}
                setSelectedProject={setSelectedProject}
                setAddProject={setAddProject}
                setCoordinates={setCoordinates}
                showModal12={showModal12}
                setSelectedProjectForAddingTask={
                  setSelectedProjectForAddingTask
                }
                setClickedEdit={setClickedEdit}
              />

              {displayModify && (
                <div
                  style={{
                    transform: `translate(${coordinates.x + 50}px, ${
                      coordinates.y - 100
                    }px)`,
                  }}
                  className="fixed top-0 left-0 bg-white"
                >
                  <ModifyProject
                    isFav={curProject.is_favorite}
                    setDisplayModify1={setDisplayModify1}
                    setEvent={setEvent}
                    showModal={showModal}
                    setClickedEdit={setClickedEdit}
                  />
                </div>
              )}

              {addProject && (
                <div
                  style={{
                    transform: `translate(${coordinates.x + 50}px, ${
                      coordinates.y
                    }px)`,
                  }}
                  className="fixed top-0 left-0 bg-white"
                >
                  <AddProject
                    setAddProject={setAddProject}
                    showModal={showModal}
                  />
                </div>
              )}

              <Modal
                title="Basic Modal"
                open={isModalOpen}
                onOk={handleSubmit}
                onCancel={handleCancel}
                okButtonProps={{ disabled: !isFormValid }}
              >
                <form onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label>Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="border p-1 w-full"
                      maxLength={12}
                      required
                    />
                  </div>

                  <div className="mt-4">
                    <label>Color</label>
                    <Select
                      value={selectedColor}
                      onChange={setSelectedColor}
                      className="w-full"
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
                    <Select
                      value={workspace}
                      onChange={setWorkspace}
                      className="w-full"
                    >
                      <Select.Option value="myPro">My Projects</Select.Option>
                      <Select.Option value="addPro">
                        + Add Team Workspace
                      </Select.Option>
                    </Select>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="favorite"
                      onChange={(e) => setAddIsFav(e.target.checked)}
                      checked={addIsFav}
                    />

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
            </Splitter.Panel>
          )}

          <Splitter.Panel className="flex justify-center">
            <button
              onClick={() => handleToggle()}
              hidden={toggleOn}
              className="toggleSideBar absolute left-3 top-5 cursor-pointer"
            >
              <VscSplitHorizontal className="text-[20px]" />
            </button>

            {showProjects && selectedProject == null && (
              <div className="w-[60%]">
                <MyProjects
                  myProjects={myProjects}
                  setShowProjects={setShowProjects}
                  setSelectedProject={setSelectedProject}
                  setAddProject={setAddProject}
                  setCoordinates={setCoordinates}
                />
              </div>
            )}

            {selectedProject != null && (
              <div className="w-[60%]">
                <SelectedProjectDetails
                  projects={projects}
                  selectedProject={selectedProject}
                  allTasks={allTasks}
                  setIsEdit={setIsEdit}
                  showModal12={showModal12}
                  setCurTask={setCurTask}
                  updateTasks={updateTasks}
                  newTaskValue={newTaskValue}
                  setNewTaskValue={setNewTaskValue}
                  setApiCallLoading={setApiCallLoading}
                  apiCallLoading={apiCallLoading}
                />
              </div>
            )}

            <Modal
              open={isModalOpen1}
              onOk={handleOk12}
              onCancel={handleCancel12}
              mask={false}
              footer={[
                <Button
                  key="cancel"
                  onClick={handleCancel12}
                  className="bg-gray-200"
                >
                  Cancel
                </Button>,
                <Button
                  key="add"
                  onClick={handleClick12}
                  className={`bg-[#dc4d3f] text-white ${
                    newTaskValue.content.length > 0
                      ? "opacity-100"
                      : "opacity-40"
                  } hover:bg-[#c13225]`}
                >
                  {isEdit ? "Update Task" : "Add task"}
                </Button>,
              ]}
            >
              <div className="flex flex-col">
                <input
                  type="text"
                  placeholder="Go to market Saturday Morning"
                  className="placeholder-font-bold text-xl outline-none"
                  value={newTaskValue.content}
                  maxLength={20}
                  onChange={(e) => {
                    setNewTaskValue((prev) => {
                      return { ...prev, content: e.target.value };
                    });
                  }}
                />
                <input
                  type="text"
                  placeholder="Description"
                  className="text-sm outline-none"
                  value={newTaskValue.description}
                  maxLength={20}
                  onChange={(e) => {
                    setNewTaskValue((prev) => {
                      return { ...prev, description: e.target.value };
                    });
                  }}
                />

                <hr />
                <div className="absolute bottom-5">
                  <Select
                    defaultValue={newTaskValue.project_id}
                    onChange={(e) => {
                      setNewTaskValue((prev) => {
                        return { ...prev, project_id: e };
                      });
                      setSelectedProjectForAddingTask(() => e);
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
        </Splitter>
      )}
    </>
  );
};

export default HomePage;
