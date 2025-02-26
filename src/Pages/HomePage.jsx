import React, { useState, useEffect } from 'react';
import Sample from '../Components/Navbar';
import { Splitter } from 'antd';
import Navbar from '../Components/Navbar';
import { PiHash } from "react-icons/pi";
import { BiDotsHorizontalRounded } from "react-icons/bi";
import ModifyProject from '../NavBarComponents/ModifyProject';

const HomePage = ({projects, api, refreshProjects}) => {

  const [myProjects, setMyProjects] = useState([]);
  const [myFav, setMyFav] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggleOn, setToggleOn] = useState(true);
  const [displayModify, setDisplayModify] = useState(false);
  const [curProject, setCurProject] = useState({});
  const [coordinates, setCoordinates] = useState({});

  const [event, setEvent] = useState(-1);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".cont")) {
        setDisplayModify(false);
      }
    };
  
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);


  function handleClick(e, isFavorite){
    if(e.target.parentElement.id !== ''){
      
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

    async function check() {

      setLoading(true);

      let id = curProject.id;

      if(id){

        if(event == 1){
          let res = await api.updateProject(id, { is_favorite: "false" })
          console.log(res);
        }
        else if(event == 2){
          let res = await api.updateProject(id, { is_favorite: "true" }) 
          console.log(res);
        }
        else if(event == 3){
          await api.deleteProject(id)
        }
        
        refreshProjects();
      }
    }

    if(event != -1){
      check();
      setEvent(-1);
    }
  
  }, [event]);


  useEffect(() => {
    let fav = [];
    let pro = projects.reduce((acc, ob) => {
      let item = {
        key: ob.id,
        label: <span>{ob.name}</span>,
        icon: <PiHash/>,
        extra: <span className='text-[20px]' id={ob.id} onClick={(e) => handleClick(e, ob.isFavorite)}>{ob.name == 'Inbox' ? 0 : <BiDotsHorizontalRounded/>}</span>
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


  }, [])



  function handleToggle(){
    setToggleOn(prev => !prev);
  }

  function setDisplayModify1(){
    setDisplayModify(false);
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

            <Navbar handleToggle={handleToggle} toggleOn={toggleOn} myProjects={myProjects} myFav={myFav}/> 

              {displayModify && 
                <div style={{transform : `translate(${coordinates.x+ 50}px, ${coordinates.y - 100}px)`}}
                className='fixed top-0 left-0 bg-white'>
                  <ModifyProject isFav={curProject.isFavorite} setDisplayModify1={setDisplayModify1} setEvent={setEvent}/>
                </div>}

        </Splitter.Panel>}

        <Splitter.Panel>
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
        </Splitter.Panel>
        
    </Splitter>}
    </>
    
  )
}

export default HomePage;