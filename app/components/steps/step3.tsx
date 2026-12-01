//import './step.css';
//import './step-form.css';
import '~/components/css/master.css';
import { actions,selectPersonSorted,selectTechnicSorted,selectProgramSorted,selectDbSorted} from '~/store/cv-reducer'
import { useDispatch} from 'react-redux';
import { AppDispatch } from '~/store/index';
import { useAppSelector } from '~/store/hooks';
//import TrashBin from '~/components/trash-bin';
//import Skills from '~/components/skills'
import { useState, useRef,useEffect, useImperativeHandle} from "react";
import personSkillsData from '~/components/json/personal-skills.json';
import technicalSkillsData from '~/components/json/technical-skills.json';
import programmingSkillsData from '~/components/json/programming-skills.json';
import databaseSkillsData from '~/components/json/database-skills.json';
import {MsgState} from './msg-state'
import { GreenMsg,RedMsg } from '../message';
//import { ISkill} from '~/store/init-skills';
const Step3 = (props) => {
    const sortedPersonSkills = useAppSelector(selectPersonSorted)
    const sortedTechnicSkills = useAppSelector(selectTechnicSorted)
    const sortedProgramSkills = useAppSelector(selectProgramSorted)
    const sortedDbSkills = useAppSelector(selectDbSorted)

    const personInputRef = useRef(null);
    const technicalInputRef = useRef(null);
    const programInputRef = useRef(null)
    const dbInputRef = useRef(null)
    //const proInputRef = useRef(null);
    //const dbInputRef = useRef(null);
    const checkBoxPersonalRef = useRef<HTMLInputElement[]>([])
    const checkBoxTechnicalRef = useRef<HTMLInputElement[]>([])
    const checkBoxProgrammingRef = useRef<HTMLInputElement[]>([])
    const checkBoxDBRef = useRef<HTMLInputElement[]>([])

    //const [personData, setPersonData] = useState<ISkill[]>(personalSkills);
    //const [personDataLength,setPersonDataLength] = useState(personalSkills.length)
    const [technicalData,setTechnicalData] = useState(technicalSkillsData);
    const [programmingData,setProgrammingData] = useState(programmingSkillsData);
    const [databaseData,setDatabaseData] = useState(databaseSkillsData);
    
    
    const [technicalOpen,setTechnicalOpen]= useState(false)

    const [personOtherOpen,setPersonOtherOpen] = useState(false)
    const [technicalOtherOpen,setTechnicalOtherOpen] = useState(false)
    const [programOtherOpen,setProgramOtherOpen] = useState(false)
    const [databaseOtherOpen,setDatabaseOtherOpen] = useState(false)

    //const [sortedPersonSkills,setSortedPersonSkills] = useState([])

    const dispatch = useDispatch<AppDispatch>();
    //const skills = useAppSelector(selectSkills)
    //const colors = useAppSelector(getColors);
    const [index,setIndex] = useState(0)
    const [data,setData] = useState([{}])
    const skillsRef = useRef(null);
    const [personalSkillsState, setPersonalSkillsState] = useState<MsgState>(MsgState.Idle);
    //const [updateStatus,setUpdateStatus] = useState<any>("")
    const [firstTime,setFirstTime] = useState(true)
    //const [counter,setCounter] = useState(0)
    useEffect(() =>{
       //console.log(selectSortedPersonSkills)
    })
    useEffect(()=>{
        console.log(sortedPersonSkills)
        setPersonalSkillsState(MsgState.Idle)
    },[])

    //const sortedSkillsByName = () =>{
    //    let sort_s = personSkills.sort((a, b) => a.name.localeCompare(b.name));
        
    //    setSortedPersonSkills([...sort_s])
    //}
    /*
    useEffect(()=>{
            if(personalSkills.length===0){
                if(firstTime){
                    setPersonalSkillsState(MsgState.Idle)
                    
                }else{
                    setPersonalSkillsState(MsgState.Invalid)
                }
            }else{
                 setPersonalSkillsState(MsgState.Valid)
            }
            setFirstTime(false)
        //
   },[personalSkills])
    */
    if (props.currentPage !== 3) {
        return null;
    }
    useImperativeHandle(props.ref,() =>({
                triggerSkillErrFunction: onStep3SkillErrMessage,
                
    }))
    const onStep3SkillErrMessage =(v)=>{
            setPersonalSkillsState(MsgState.Invalid)
    }
   
    const handleBlur = (e) =>{
        e.preventDefault();
        const { name, value } = e.target;
        dispatch(actions.addSkills(value))
    }
    
    const personSkillsChange = (e) =>{
        const {id,value} = e.target; 
        if(e.target.name ==="Other Personal Skill"){
            setPersonOtherOpen(!personOtherOpen)
        }else{
            let isPsChecked = false;
            if(e.target.checked){
                //dispatch(actions.updatePersonSkills({id:id,checked:true}))
                isPsChecked = true;
                setPersonalSkillsState(MsgState.Valid)
            }else{
                //const rm:any = dispatch(actions.updatePersonSkills({id:id,checked:false}));
                isPsChecked = true;
            }
            dispatch(actions.updatePersonSkills({id:id,checked:isPsChecked}))
        }
    } 
    const technicalSkillsChange = (e) =>{
        const {id,name,value} = e.target; 
        if(e.target.name ==="Other Technical Skill"){
            setTechnicalOtherOpen(!technicalOtherOpen)
        }else{
            dispatch(actions.updateTechnicSkills({id:id,checked:e.target.checked}))
        }
    } 
    const programSkillsChange = (e) =>{
        
        const {id,name,value} = e.target; 
        if(id ==="Other Programming Skill"){
            setProgramOtherOpen(!programOtherOpen)
        }else{
            dispatch(actions.updateProgramSkills({id:id,checked:e.target.checked}))
        }
    } 
    const databaseSkillsChange = (e) =>{
       // alert("E")
       // alert(e.target.id)
        //const {id,name,value} = e.target; 
        if(e.target.id==="Other Database Skill"){
            alert("E")
            setDatabaseOtherOpen(!databaseOtherOpen)
        }else{
            dispatch(actions.updateDbSkills({id:e.target.id,checked:e.target.checked}))
        }
    } 
    const addOtherPersonSkills =  () =>{
        const otherInput = personInputRef.current.value
        const new_id = 100 - sortedPersonSkills.length;
        dispatch(actions.addOtherPersonSkill({id:new_id,name:otherInput,checked:true}))
        setPersonOtherOpen(!personOtherOpen);
        personInputRef.current.value='';
    }
    const addOtherTechnicalSkills =  () =>{
        const otherInput = technicalInputRef.current.value
        const new_id = 100 - sortedTechnicSkills.length;
        dispatch(actions.addOtherTechnicSkill({id:new_id,name:otherInput,checked:true}))
        setTechnicalOtherOpen(!technicalOtherOpen);
        technicalInputRef.current.value='';
    }
    const addOtherProgramSkills =  () =>{
        const otherInput = programInputRef.current.value
        const new_id = 100 - sortedProgramSkills.length;
        dispatch(actions.addOtherProgramSkill({id:new_id,name:otherInput,checked:true}))
        setProgramOtherOpen(!programOtherOpen);
        programInputRef.current.value='';
    }

    const addOtherDatabaseSkills =  () =>{
        const otherInput = dbInputRef.current.value
        const new_id = 100 - sortedDbSkills.length;
        dispatch(actions.addOtherDbSkill({id:new_id,name:otherInput,checked:true}))
        setDatabaseOtherOpen(!databaseOtherOpen);
        dbInputRef.current.value='';
    }

    const handleTechnicalChange = (e) =>{
        const {name,value} = e.target; 
        if(e.target.name ==="Other"){
            setTechnicalOtherOpen(!technicalOtherOpen)
        }else{
            setTechnicalData((pd) => pd.map(itm =>
                itm.name === name ? { ...itm, checked: !itm.checked } : itm
            ))
            if(e.target.checked){
                dispatch(actions.addTechnicalSkills({skill:value}))
                //setPersonalSkillsState(MsgState.Valid)
               
            }else{
                const rm:any = dispatch(actions.removeTechnicalSkills({skill:value}));
                //setUpdateStatus(rm)
            }
        }

    } 
    /*
    const handleProgrammingChange = (e) =>{
        const {name,value} = e.target;
        if(e.target.name ==="Other Programming Skill"){
            setdOtherOpen(!programmingOtherOpen);
        }else{
            setProgrammingData((pd) => pd.map(itm =>
                itm.name === name ? { ...itm, checked: !itm.checked } : itm
            ))
            if(e.target.checked){
                dispatch(actions.addProgrammingSkills({name:name}))
                //setPersonalSkillsState(MsgState.Valid)
            }else{
                const rm:any = dispatch(actions.removeProgrammingSkills({skill:value}));
                //setUpdateStatus(rm)
            }
        }
    }

    const handleDatabaseChange = (e) =>{
        const {name,value} = e.target;
        if(e.target.name ==="Other Programming Skill"){
            setDatabseOtherOpen(!programmingOtherOpen);
        }else{
            setProgrammingData((pd) => pd.map(itm =>
                itm.name === name ? { ...itm, checked: !itm.checked } : itm
            ))
             if(e.target.checked){
                dispatch(actions.addDatabaseSkills({skill:value}))
                //setPersonalSkillsState(MsgState.Valid)
            }else{
                const rm:any = dispatch(actions.removeDatabaseSkills({skill:value}));
                //setUpdateStatus(rm)
            }
        }
    }
    const handleDBChange = (e) =>{
        const {name,value} = e.target
        if(e.target.name ==="Other Database Skill"){
            //alert(databaseOtherOpen)
            setDatabaseOtherOpen(!databaseOtherOpen);
        }else{
            setDatabaseData((preItems) => preItems.map(item =>
                item.name === name ? { ...item, checked: !item.checked } : item
            ))
            
            dispatch(actions.addSkills({group:'database',skill:value}))
        }
    }
    */
    
        
    const addTechnicalSkill =  () =>{
        const technicalInput = technicalInputRef.current.value
        const new_id = 100 - technicalData.length;
       
        const temp = [...technicalData, { id: new_id,name: technicalInput, checked: true }];
        const sortedAsc = [...temp].sort((a, b) => a.id - b.id);
        setTechnicalData(sortedAsc);
        setTechnicalOtherOpen(!technicalOtherOpen);
        technicalInputRef.current.value='';
        dispatch(actions.addSkills({group:'technical',skill:technicalInput}))
    }
    const addProgrammingSkill = () =>{
        const proInput = programInputRef.current.value
        const new_id = 100 - programmingData.length;
       
        const temp = [...programmingData, { id: new_id,name: proInput, checked: true }];
        const sortedAsc = [...temp].sort((a, b) => a.id - b.id);
        setProgrammingData(sortedAsc);
        setProgramOtherOpen(!programOtherOpen);
        programInputRef.current.value='';
        dispatch(actions.addSkills({group:'programming',skill:proInput}))
        //if
        //checkBoxProgrammingRef.current.checked=false;
       
    }
    const addDBSkill = () =>{
        const dbInput = dbInputRef.current.value
        const new_id = 100 - databaseData.length;

        const temp = [...databaseData, { id: new_id,name: dbInput, checked: true }];
        const sortedAsc = [...temp].sort((a, b) => a.id - b.id);
        setDatabaseData(sortedAsc);
        setDatabaseOtherOpen(!databaseOtherOpen);
        dbInputRef.current.value='';
        dispatch(actions.addSkills({group:'database',skill:dbInput}))
        //checkBoxDBRef.current[100].checked=false;
        //for (const id in checkBoxDBRef.current) {
        //    console.log(checkBoxDBRef.current[id])
        //}
    }
    const cancelPersonSkill = () =>{
        setPersonOtherOpen(!personOtherOpen);
        checkBoxPersonalRef.current[100].checked = false;
    }
    const cancelTechnicalSkill = () =>{
        setTechnicalOtherOpen(!technicalOtherOpen);
        checkBoxTechnicalRef.current[100].checked = false;
    }
    const cancelProgrammingSkill = () =>{
        //setProgrammingOtherOpen(!programmingOtherOpen);
        checkBoxProgrammingRef.current[100].checked = false;
    }
    const cancelDBSkill = () =>{
        setDatabaseOtherOpen(!databaseOtherOpen);
        checkBoxDBRef.current[100].checked = false;
    }
    const onTechAdd = () =>{
        setTechnicalOpen(!technicalOpen)
    }
    return (
        
        <div className='step-container'>
            <div className="step-topic-wrapper">
                <div className='step-topic'>Personal Skills<span className="asterick">*</span></div>
                <div className="step-topic-error">
                    {personalSkillsState === MsgState.Idle && <></>}
                    {personalSkillsState === MsgState.Valid && <></>}
                    {personalSkillsState === MsgState.Invalid && <RedMsg >{"Personal Skill is requried"}</RedMsg>}
                </div>
            </div>
             <br/>
            <div className="check-box-container">
                {sortedPersonSkills.map((pe, index) => (
                    <div className="checkbox-group">
                        <input id={pe.name} ref={(el)=>{if (el) checkBoxPersonalRef.current[pe.id] = el}} type="checkbox" checked={pe.checked}  name={pe.name} onChange={personSkillsChange} />
                        <label htmlFor={pe.name}>{pe.name}</label>
                    </div>
                ))}
            </div>
            <div className={`skills-slide-container ${personOtherOpen ? "open" : ""}`}>
                <div className="button-wrapper1">
                    <label className="lbl-title" >Add New Personal Skill</label>
                    <label className="error-msg">&nbsp;</label>
                </div>
             
                <div className="row-wrapper-other">
                    <input type='text' ref={personInputRef} className='input-field1' placeholder='Please enter your skills or tools.' />
                    <button className="short-btn" onClick={addOtherPersonSkills}>Add Other Skill</button>
                    <button className="short-btn" onClick={(e)=>setPersonOtherOpen(!personOtherOpen)}>Cancel</button>
                </div>
            </div>
            {/* Technic skills */}
            <div className="step-topic-wrapper">
                <div className='step-topic'>Technical Skills</div>
                <div className="step-topic-error">&nbsp;</div>
            </div>
             <br/>
            <div className="check-box-container">
                {sortedTechnicSkills.map((pe, index) => (
                    <div className="checkbox-group">
                        <input id={pe.name} ref={(el)=>{if (el) checkBoxTechnicalRef.current[pe.id] = el}} type="checkbox" checked={pe.checked}  name={pe.name} onChange={technicalSkillsChange} />
                        <label htmlFor={pe.name}>{pe.name}</label>
                    </div>
                ))}
            </div>
            <div className={`skills-slide-container ${technicalOtherOpen ? "open" : ""}`}>
                <div className="button-wrapper1">
                    <label className="lbl-title" >Add New Technical Skill</label>
                    <label className="error-msg">&nbsp;</label>
                </div>
                
                <div className="row-wrapper-other">
                    <input type='text' ref={technicalInputRef} className='input-field1' placeholder='Please enter your skills or tools.' />
                    <button className="short-btn" onClick={addOtherTechnicalSkills}>Add Other Skill</button>
                    <button className="short-btn" onClick={((e) =>setTechnicalOtherOpen(!technicalOtherOpen))}>Cancel</button>
                </div>
            </div>
            {/* End technic skill */}
            <div className="step-topic-wrapper">
                <div className='step-topic'>Programming Skills</div>
            </div>
             <br/>
            <div className="check-box-container">
                {sortedProgramSkills.map((pe, index) => (
                    <div className="checkbox-group">
                        <input id={pe.name} ref={(el)=>{if (el) checkBoxPersonalRef.current[pe.id] = el}} type="checkbox" checked={pe.checked}  name={pe.name} onChange={programSkillsChange} />
                        <label htmlFor={pe.name}>{pe.name}</label>
                    </div>
                ))}
            </div>
            <div className={`skills-slide-container  ${programOtherOpen ? "open" : ""}`}>
                <div className="button-wrapper1">
                    <label className="lbl-title" >Add New Programming Skill</label>
                    <label className="error-msg">&nbsp;</label>
                </div>
                <div className="row-wrapper-other">
                    <input type='text' ref={programInputRef} className='input-field1' placeholder='Please enter your skills or tools.' />
                    <button className="short-btn" onClick={addOtherProgramSkills}>Add Other Skill</button>
                    <button className="short-btn" onClick={(e)=> setProgramOtherOpen(!programOtherOpen)}>Cancel</button>
                </div>
            </div>
            {/*  Database Skills */}
            <div className="step-topic-wrapper">
                <div className='step-topic'>Database Skills</div>
            </div>
             <br/>
            <div className="check-box-container">
                {sortedDbSkills.map((pe, index) => (
                    <div className="checkbox-group">
                        <input id={pe.name} ref={(el)=>{if (el) checkBoxPersonalRef.current[pe.id] = el}} type="checkbox" checked={pe.checked}  name={pe.name} onChange={databaseSkillsChange} />
                        <label htmlFor={pe.name}>{pe.name}</label>
                    </div>
                ))}
            </div>
            <div className={`skills-slide-container ${databaseOtherOpen ? "open" : ""}`}>
                <div className="button-wrapper1">
                    <label className="lbl-title" >Add New Database Skill</label>
                    <label className="error-msg">&nbsp;</label>
                </div>
               
                <div className="row-wrapper-other">
                    <input type='text' ref={dbInputRef} className='input-field1' placeholder='Please enter your skills or tools.' />
                    <button className="short-btn" onClick={addOtherDatabaseSkills}>Add Other Skill</button>
                    <button className="short-btn" onClick={(e)=> setDatabaseOtherOpen(!databaseOtherOpen)}>Cancel</button>
                </div>
            </div>
        </div>
        
        
    )
}

export default Step3;