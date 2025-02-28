import React from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Menu, Select } from 'antd';
import UserDropDown from '../NavBarComponents/UserDropDown';
import {PlusCircleFilled} from '@ant-design/icons';
import { IoSearchOutline } from "react-icons/io5";
import { MdInbox } from "react-icons/md";
import { IoCalendarClearOutline } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { BsFillGridFill } from "react-icons/bs";
import { PiHash } from "react-icons/pi";
import { BiDotsHorizontalRounded } from "react-icons/bi";

import { GoPlus } from "react-icons/go";
import { useState } from 'react';
import { Button, Modal } from 'antd';


import { DownOutlined, SmileOutlined } from '@ant-design/icons';
import { Dropdown, Space } from 'antd';

const Navbar = ({ projects, handleToggle, myProjects, myFav, setShowProjects, setSelectedProject, setAddProject, setCoordinates, curProject , isEdit, api, refreshProjects, showModal12}) => {

  
  const items1 = [
      {
        key: '1',
        label: (
          <a target="_blank" rel="noopener noreferrer" href="https://www.antgroup.com">
            1st menu item
          </a>
        ),
      },
      {
        key: '2',
        label: (
          <a target="_blank" rel="noopener noreferrer" href="https://www.aliyun.com">
            2nd menu item (disabled)
          </a>
        ),
        icon: <SmileOutlined />,
        disabled: true,
      },
      {
        key: '3',
        label: (
          <a target="_blank" rel="noopener noreferrer" href="https://www.luohanacademy.com">
            3rd menu item (disabled)
          </a>
        ),
        disabled: true,
      },
      {
        key: '4',
        danger: true,
        label: 'a danger item',
      },
    ];


  const items = [
    {
      key: 'addTask',
      label: <span className='text-red-500'>Add task</span>,
      icon: <PlusCircleFilled style={{color: 'red', fontSize: '20px'}}/>,
    },
    {
      key: 'Search',
      label: 'Search',
      icon: <IoSearchOutline style={{fontSize: '20px'}}/>,
    },
    myProjects[0],
    {
      key: 'Today',
      label: 'Today',
      icon: <div>
          <IoCalendarClearOutline style={{fontSize: '20px'}}/>
        </div>,
      extra: 0
    },
    {
      key: 'Upcoming',
      label: 'Upcoming',
      icon: <SlCalender style={{fontSize: '20px'}}/>,
    },
    {
      key: 'Filters_and_Labels',
      label: 'Filters & Labels',
      icon: <BsFillGridFill style={{fontSize: '20px'}}/>,
    },
  
  
    {
      key: 'sub1',
      id: 'MyFav',
      label: 'Favorites',
      children: myFav,
    },


    {
      key: 'sub2',
      id: 'MyPro',
      label: (
      <div className='MyPro' style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>My Projects</span>

        <GoPlus className='plusIcon text-[20px] mr-[10px]' onClick={(e) => {
          e.stopPropagation();
          setAddProject(true);

          setCoordinates({
            x: e.clientX, 
            y: e.clientY
          });

          }}/>
          
      </div>),

      children: myProjects.slice(1),
      onTitleClick: () => {
        setShowProjects(true);
        setSelectedProject(null);
      }
    },


    {
      type: 'divider',
    },
    
  ];




    function f(){
      handleToggle();
    }
    
    function onClick1(e){
      console.log(e.key);
      if(e.key == 'addTask'){
          showModal12(e);
      }
      else if(e.key.length == 16){
        console.log('selected a project', e.key);
        setSelectedProject(e.key);
        setShowProjects(false);
      }

    };

    function handleHover(e){

    }


  return (
    <>
      <div className='Top h-[50px] flex justify-between items-center px-[10px]'>
        <UserDropDown/>
        <div className="c2 flex">
            <div className="notifications">
              <a
      aria-label="Notifications"
      aria-disabled="false"
      className="_3930afa0 aa19cb97 _7246d092 abd5766f"
      href="/app/notifications"
    >
      <div className="hQNkkcQ fb8d74bb _14423c92 e4e217d4 _5f8879d9 b76144ce b4e05554">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="m6.585 15.388-.101.113c-.286.322-.484.584-.484 1h12c0-.416-.198-.678-.484-1l-.101-.113c-.21-.233-.455-.505-.7-.887-.213-.33-.355-.551-.458-.79-.209-.482-.256-1.035-.4-2.71-.214-3.5-1.357-5.5-3.857-5.5s-3.643 2-3.857 5.5c-.144 1.675-.191 2.227-.4 2.71-.103.239-.245.46-.457.79-.246.382-.491.654-.701.887Zm10.511-2.312c-.083-.341-.131-.862-.241-2.148-.113-1.811-.469-3.392-1.237-4.544C14.8 5.157 13.57 4.5 12 4.5c-1.571 0-2.8.656-3.618 1.883-.768 1.152-1.124 2.733-1.237 4.544-.11 1.286-.158 1.807-.241 2.148-.062.253-.13.373-.46.884-.198.308-.373.504-.57.723-.074.081-.15.166-.232.261-.293.342-.642.822-.642 1.557a1 1 0 0 0 1 1h3a3 3 0 0 0 6 0h3a1 1 0 0 0 1-1c0-.735-.35-1.215-.642-1.557-.082-.095-.158-.18-.232-.261-.197-.22-.372-.415-.57-.723-.33-.511-.398-.63-.46-.884ZM14 17.5h-4a2 2 0 1 0 4 0Z"
            clipRule="evenodd"
          ></path>
        </svg>
      </div>
              </a>  
            </div>
            <button onClick={() => f()} className="toggleSideBar">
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
        </div>
      </div>

      <Menu

        onClick={(e) => onClick1(e)}
        onMouseOver={(e) => handleHover(e)}
        style={{
          width: '100%',
        }}
        defaultSelectedKeys={['1', '6MQ9CmX4F7pqWC7W']}
        defaultOpenKeys={['sub1']}
        mode="inline"
        items={items}
      />

    </>
    
  );
};
export default Navbar;
