import React from "react";
import { Menu } from "antd";

const ActiveProjects = ({
  myProjects,
  setShowProjects,
  setSelectedProject,
}) => {
  function onClick1(e) {
    if (e.key.length == 10) {
      setSelectedProject(e.key);
      setShowProjects(false);
    }
  }

  return (
    <>
      <div className="flex flex-col gap-[30px]">
        <span className="font-bold">{myProjects.length - 1} Projects</span>
        <Menu
          onClick={(e) => onClick1(e)}
          style={{
            width: "100%",
          }}
          defaultSelectedKeys={["1"]}
          defaultOpenKeys={["sub1"]}
          mode="inline"
          items={myProjects.slice(1)}
        />
      </div>
    </>
  );
};

export default ActiveProjects;
