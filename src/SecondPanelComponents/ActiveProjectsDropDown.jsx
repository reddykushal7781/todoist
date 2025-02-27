import React, { Children } from 'react';
import Icon, { DownOutlined } from '@ant-design/icons';
import { Dropdown, Space } from 'antd';
import { TfiMenuAlt } from "react-icons/tfi";
import { LuArchive } from "react-icons/lu";
import { icons } from 'antd/es/image/PreviewGroup';





const ActiveProjectsDropDown = ({setActiveProjects, setArchivedProjects}) => {

    const items = [
        {
          label: (
            <span className='text-black'>
              Project Type
            </span>
          ),
          key: '0',
          type: 'group',
          children:[
            {
                label: (
                  <span >
                    Active Projects
                  </span>
                ),
                key: '1',
                icon: <TfiMenuAlt/>,
                onClick: () => {
                  setActiveProjects(true);
                  setArchivedProjects(false)
                },
            },
            {
                label: (
                  <span >
                    Archived Projects
                  </span>
                ),
                key: '2',
                icon: <LuArchive/>,
                onClick: () => {
                  setArchivedProjects(true)
                  setActiveProjects(false)
                }
            },
          ]
        },
        
      ];


  return (
    <Dropdown
        menu={{
        items,
        }}
        trigger={['click']}
    >
        <a onClick={(e) => e.preventDefault()}>
        <Space>
            Active Projects
            <DownOutlined />
        </Space>
        </a>
    </Dropdown>
  )
}

export default ActiveProjectsDropDown;

