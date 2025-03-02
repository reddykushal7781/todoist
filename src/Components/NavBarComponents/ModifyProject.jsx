import React from "react";
import { Divider } from "antd";
import { BiSolidEditAlt } from "react-icons/bi";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { IoHeartDislikeOutline } from "react-icons/io5";
import { AiTwotoneDelete } from "react-icons/ai";

const ModifyProject = ({
  isFav,
  setDisplayModify1,
  setEvent,
  showModal,
  setClickedEdit,
}) => {
  return (
    <>
      <div
        onClick={() => setDisplayModify1()}
        className="cont w-[300px] shadow-xl rounded-md"
      >
        <button
          onClick={(e) => {
            setClickedEdit(() => true);
            showModal(e);
          }}
          className="edit flex hover:bg-gray-300 w-[100%] gap-[10px] h-[30px] items-center pl-[10px]"
        >
          <BiSolidEditAlt />
          <span>Edit</span>
        </button>

        {isFav && (
          <button
            onClick={() => setEvent(1)}
            className="removeFav flex hover:bg-gray-300 w-[100%] gap-[10px] h-[30px] items-center pl-[10px]"
          >
            <IoHeartDislikeOutline />
            <span>remove from Favorites</span>
          </button>
        )}

        {!isFav && (
          <button
            onClick={() => setEvent(2)}
            className="addFav flex hover:bg-gray-300 w-[100%] gap-[10px] h-[30px] items-center pl-[10px]"
          >
            <MdOutlineFavoriteBorder />
            <span>Add to Favourites</span>
          </button>
        )}

        <Divider className="my-[10px]" />

        <button
          onClick={() => setEvent(3)}
          className="Delete flex hover:bg-gray-300 hover:bg-gray-300 w-[100%] gap-[10px] h-[30px] items-center pl-[10px]"
        >
          <AiTwotoneDelete />
          <span className="text-red-500">Delete</span>
        </button>
      </div>
    </>
  );
};

export default ModifyProject;
