import { PiDotsSixVerticalBold } from "react-icons/pi";
import { AiOutlineEdit } from "react-icons/ai";
import { MdDateRange } from "react-icons/md";
import { Checkbox, Select } from "antd";
import { SlCalender } from "react-icons/sl";
import { ImBin2 } from "react-icons/im";
import React, { useEffect, useState } from "react";
import { modify } from "../assets/FormattingTaskContent";

const SingleTaskComponent = ({
  projects,
  curTasks,
  selectedProject,
  showModal12,
  setIsEdit,
  setCurTask,
  handleDelete,
  handleCheck,
  handleShift,
  setNewTaskValue,
}) => {
  const [itemList, setItemList] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ans = modify(curTasks);

    setItemList(ans);
    setLoading(false);
  }, [curTasks, selectedProject]);

  return (
    <>
      {!loading && (
        <div className="item">
          {curTasks?.map((ob, index) => {
            return (
              <div
                
                className="itemCont flex group items-center h-[70px] hover:bg-gray-300 rounded-md max-md:px-[10px] relative"
                key={index}
              >
                <div>
                  <PiDotsSixVerticalBold className="opacity-0 group-hover:opacity-100" />
                </div>

                <div className="c1 flex gap-[10px] max-md:ml-[20px] flex-1 justify-start">
                  <Checkbox
                    onChange={(e) => {
                      if (e.target.checked) {
                        handleCheck(ob.id);
                      }
                    }}
                  />

                  <div
                    style={{
                      width: 'clamp(200px, 80%, 400px)'
                    }} 
                    className="flex flex-col">
                    <div
                      className="h-[20px] flex items-center">
                      {itemList[index]?.ans}
                      {itemList[index]?.url != "" ? (
                        <a
                          href={itemList[index]?.url}
                          className="underline hover:text-red-500"
                        >
                          {itemList[index]?.url_content}
                        </a>
                      ) : (
                        ""
                      )}
                    </div>

                    <div className="flex mt-[10px] gap-3 items-center">
                      <SlCalender size={10} />
                      <span className="h-[20px]">{ob?.due?.date}</span>
                    </div>
                  </div>
                </div>

                <div className="c2 hidden group-hover:flex group-focus-within:flex gap-[10px] items-center w-[100px] justify-end">
                  <div>
                    <AiOutlineEdit
                      onClick={(e) => {
                        setIsEdit(true);
                        setCurTask(ob.id);
                        setNewTaskValue({
                          content: ob.content,
                          description: ob.description,
                          project_id: ob.project_id,
                        });
                        showModal12(e);
                      }}
                    />
                  </div>
                  <div>
                    <MdDateRange />
                  </div>
                  <div>
                    <Select
                      value={selectedProject}
                      onChange={(e) => {
                        setNewTaskValue((prev) => {
                          return { ...prev, project_id: e };
                        });
                        handleShift(ob.id, ob, e);
                      }}
                      style={{
                        width: 120,
                      }}
                      options={projects.map((project) => {
                        return { value: project?.id, label: project?.name };
                      })}
                      onMouseEnter={(e) => e.stopPropagation()}
                    />
                  </div>
                  <div>
                    <ImBin2
                      onClick={() => {
                        handleDelete(ob.id);
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default SingleTaskComponent;
