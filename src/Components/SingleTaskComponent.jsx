import { PiDotsSixVerticalBold } from "react-icons/pi";
import { AiOutlineEdit } from "react-icons/ai";
import { MdDateRange } from "react-icons/md";
import { MdOutlineModeComment } from "react-icons/md";
import { BsThreeDots } from "react-icons/bs";
import { Checkbox } from 'antd';
import { FaCalendarDays } from "react-icons/fa6";

import React, { useEffect, useState } from 'react';
import {
  AppstoreOutlined,
  ContainerOutlined,
  DesktopOutlined,
  MailOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PieChartOutlined,
} from '@ant-design/icons';
import { Menu } from 'antd';


const SingleTaskComponent = ({curTasks}) => {

    const [itemList, setItemList] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        function modify(){

            let ans = curTasks.map((ob, index) => {
                console.log(ob);
                let content = null;
                let str = ob.content;
                let ans = '', url = '', url_content = '';
                if(str.includes('[')){
                    url = str.substring(str.indexOf('(') + 1, str.lastIndexOf(')'));
                    url_content = str.substring(str.indexOf('[') + 1, str.lastIndexOf(']'));
                }

                for(let c of str){
                    if(c == '[') break;
                    ans += c;
                }
                return {
                    key: index,
                    label: 
                    <div className="itemCont flex group items-center flex-row">
                      <div className="w-[5px]">   
                          <PiDotsSixVerticalBold className="hidden group-hover:block"/>
                      </div>
                      <div className="c1 flex gap-[10px] ml-[20px] flex-1 justify-start">
                            <Checkbox/>
                            <div className="items-between">
                                <div>
                                    {ans}
                                    {url != '' ? <a href={url} className="underline hover:text-red-500">{url_content}</a> : ''}
                                </div>
                                <div className="flex">
                                    <FaCalendarDays/>
                                    <div>{ob?.deadline?.date}</div>
                                </div>
                                
                            </div>
                            
                      </div>
                      <div className="c2 hidden group-hover:flex gap-[10px] items-center w-[100px] justify-end">
                          <AiOutlineEdit/>
                          <MdDateRange/>
                          <MdOutlineModeComment/>
                          <BsThreeDots/>
                      </div>
          
                    </div>,
                     style: { height: "70px", lineHeight: "70px" },
                    }
                })

            return ans;
        }

        console.log(curTasks);

        let ans = modify();

        

        console.log(ans);
        setItemList(ans);
        setLoading(false);

    }, [curTasks])

    

  return (
    <>
        {!loading && <div className="item">
            <Menu
                // defaultSelectedKeys={[]}
                // defaultOpenKeys={['sub1']}
                mode="inline"
                // theme="dark"
                // inlineCollapsed={collapsed}
                items={itemList}
            />
        </div>}
    </>
  )
}

export default SingleTaskComponent