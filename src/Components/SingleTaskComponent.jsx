import { PiDotsSixVerticalBold } from "react-icons/pi";
import { AiOutlineEdit } from "react-icons/ai";
import { MdDateRange } from "react-icons/md";
import { MdOutlineModeComment } from "react-icons/md";
import { BsThreeDots } from "react-icons/bs";
import { Checkbox } from 'antd';
import { SlCalender } from "react-icons/sl";
import { ImBin2 } from "react-icons/im";



import React, { use, useEffect, useState } from 'react';


const SingleTaskComponent = ({curTasks, selectedProject, refreshProjects, api, showModal12, setIsEdit,setCurTask}) => {

    const [itemList, setItemList] = useState(null);
    const [loading, setLoading] = useState(true);

    function modify(){

        let ans = curTasks.map((ob, index) => {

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

            return {'index': index, 'ans': ans, 'url': url, 'url_content': url_content}

        })
        
        return ans;

    }

    async function handleDelete(id){

        console.log('clicked');
        try {
            await api.deleteTask(id)
            refreshProjects();
        } catch (error) {
            console.error(error);
        }
        
    }
    
    useEffect(() => {

        let ans = modify();

        setItemList(ans);
        setLoading(false);

    }, [curTasks, selectedProject]);


    async function handleCheck(id){
        try {
            await api.closeTask(id);
            refreshProjects();
            
        } catch (error) {
            console.error(error);
        }
        
    }

    

  return (
    <>
        {!loading && <div className="item">
            {curTasks?.map((ob, index) => {
                
                return (<div className="itemCont flex group items-center w-[700px] h-[70px] hover:bg-gray-300 rounded-md px-[10px]" key={index}>
                    <div >   
                        <PiDotsSixVerticalBold className="opacity-0 group-hover:opacity-100"/>
                    </div>
 
                            <div className="c1 flex gap-[10px] ml-[20px] flex-1 justify-start">
                                <Checkbox onChange={(e) => {
                                    if(e.target.checked){
                                        handleCheck(ob.id);
                                    }
                                    
                                }}/>
 
                                <div className="flex flex-col">
                                    <div className="h-[20px] flex justify-center items-center">
                                            {itemList[index]?.ans}
                                            {itemList[index]?.url != '' ?<a href={itemList[index]?.url} className="underline hover:text-red-500">{itemList[index]?.url_content}</a> : ''}
                                    </div>
 
                                    <div className="flex mt-[10px] gap-3 items-center" >
                                        <SlCalender size={10}/>
 
                                        <span className="h-[20px]">{ob?.due?.date}</span>
                                    </div>
                                 
                                </div>
                             
                            </div>
 
                            <div className="c2 hidden group-hover:flex gap-[10px] items-center w-[100px] justify-end">
                                <AiOutlineEdit onClick={(e) => {
                                    setIsEdit(true);
                                    setCurTask(ob.id);
                                    showModal12(e);
                                    
                                }}/>
                                <MdDateRange/>
                                <MdOutlineModeComment/>
                                <ImBin2 onClick={() => {
                                    handleDelete(ob.id);
                                }}/>
                            </div>
            
                </div>)
                    
            })}
        </div>}
    </>
  )
}

export default SingleTaskComponent