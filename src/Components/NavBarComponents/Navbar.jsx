import React from "react";
import { Menu } from "antd";
import UserDropDown from "./UserDropDown";
import { PlusCircleFilled } from "@ant-design/icons";
import { IoSearchOutline } from "react-icons/io5";
import { IoCalendarClearOutline } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { BsFillGridFill } from "react-icons/bs";
import { GoPlus } from "react-icons/go";
import { IoMdNotificationsOutline } from "react-icons/io";
import { VscSplitHorizontal } from "react-icons/vsc";

const Navbar = ({
  handleToggle,
  myProjects,
  myFav,
  setShowProjects,
  setSelectedProject,
  setAddProject,
  setCoordinates,
  showModal12,
  setSelectedProjectForAddingTask,
  setClickedEdit,
  setNewTaskValue
}) => {
  const items = [
    {
      key: "addTask",
      label: <span className="text-red-500">Add task</span>,
      icon: <PlusCircleFilled style={{ color: "red", fontSize: "20px" }} />,
    },
    {
      key: "Search",
      label: "Search",
      icon: <IoSearchOutline style={{ fontSize: "20px" }} />,
    },
    myProjects[0],
    {
      key: "Today",
      label: "Today",
      icon: (
        <div>
          <IoCalendarClearOutline style={{ fontSize: "20px" }} />
        </div>
      ),
      extra: 0,
    },
    {
      key: "Upcoming",
      label: "Upcoming",
      icon: <SlCalender style={{ fontSize: "20px" }} />,
    },
    {
      key: "Filters_and_Labels",
      label: "Filters & Labels",
      icon: <BsFillGridFill style={{ fontSize: "20px" }} />,
    },
    {
      key: "sub1",
      id: "MyFav",
      label: "Favorites",
      children: myFav,
    },
    {
      key: "sub2",
      id: "MyPro",
      label: (
        <div
          className="MyPro"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span>My Projects</span>

          <GoPlus
            className="plusIcon text-[20px] mr-[10px]"
            onClick={(e) => {
              e.stopPropagation();
              setAddProject(true);
              setClickedEdit(() => false);

              setCoordinates({
                x: e.clientX,
                y: e.clientY,
              });
            }}
          />
        </div>
      ),

      children: myProjects.slice(1),
      onTitleClick: () => {
        setShowProjects(true);
        setSelectedProject(null);
      },
    },
    {
      type: "divider",
    },
  ];

  function f() {
    handleToggle();
  }

  function onClick1(e) {
    if (e.key == "addTask") {
      showModal12(e);
    } else if (e.key.length == 10) {
      setSelectedProject(() => e.key);
      setSelectedProjectForAddingTask(() => e.key);
      setNewTaskValue(() => ({
        content: "",
        description: "",
        project_id: e.key,
      }))
      setShowProjects(false);
    }
  }

  return (
    <>
      <div className="Top h-[50px] flex justify-between items-center px-[10px]">
        <UserDropDown />
        <div className="c2 flex">
          <IoMdNotificationsOutline className="text-[20px]"/>
          <button onClick={() => f()} className="toggleSideBar">
            <VscSplitHorizontal className="text-[20px]"/>
          </button>
        </div>
      </div>

      <Menu
        onClick={(e) => onClick1(e)}
        style={{
          width: "100%",
        }}
        defaultSelectedKeys={["1", "6MQ9CmX4F7pqWC7W"]}
        defaultOpenKeys={["sub1"]}
        mode="inline"
        items={items}
      />
    </>
  );
};

export default Navbar;
