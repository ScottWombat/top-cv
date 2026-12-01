
import '~/components/css/master.css';
import { actions,selectPersonSorted,selectTechnicSorted,selectProgramSorted,selectDbSorted} from '~/store/cv-reducer'
import { useDispatch} from 'react-redux';
import { AppDispatch } from '~/store/index';
import { useAppSelector } from '~/store/hooks';
import { useState, useRef,useEffect, useImperativeHandle} from "react";

import {MsgState} from './msg-state'
import { RedMsg } from '../message';

const Step3 = (props) => {
    const sortedPersonSkills = useAppSelector(selectPersonSorted)
    const sortedTechnicSkills = useAppSelector(selectTechnicSorted)
    const sortedProgramSkills = useAppSelector(selectProgramSorted)
    const sortedDbSkills = useAppSelector(selectDbSorted)

    const personInputRef = useRef(null);
    const technicalInputRef = useRef(null);
    const programInputRef = useRef(null)
    const dbInputRef = useRef(null)

    const checkBoxPersonalRef = useRef<HTMLInputElement[]>([])
    const checkBoxTechnicalRef = useRef<HTMLInputElement[]>([])
    const checkBoxProgrammingRef = useRef<HTMLInputElement[]>([])
    const checkBoxDBRef = useRef<HTMLInputElement[]>([])


    const [personOtherOpen,setPersonOtherOpen] = useState(false)
    const [technicalOtherOpen,setTechnicalOtherOpen] = useState(false)
    const [programOtherOpen,setProgramOtherOpen] = useState(false)
    const [databaseOtherOpen,setDatabaseOtherOpen] = useState(false)

    const dispatch = useDispatch<AppDispatch>();
    
    const [personalSkillsState, setPersonalSkillsState] = useState<MsgState>(MsgState.Idle);

  
    useEffect(()=>{
       
        setPersonalSkillsState(MsgState.Idle)
    },[])

   
    if (props.currentPage !== 3) {
        return null;
    }
    useImperativeHandle(props.ref,() =>({
                triggerSkillErrFunction: onStep3SkillErrMessage,
                
    }))
    const onStep3SkillErrMessage =(v)=>{
            setPersonalSkillsState(MsgState.Invalid)
    }
   
   
    
    const personSkillsChange = (e) =>{
        const {id,value} = e.target; 
        if(e.target.name ==="Other Personal Skill"){
            setPersonOtherOpen(!personOtherOpen)
        }else{
            let isPsChecked = false;
            if(e.target.checked){
                isPsChecked = true;
                setPersonalSkillsState(MsgState.Valid)
            }else{
                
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
        if(e.target.id==="Other Database Skill"){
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
                        <input id={pe.name} ref={(el)=>{if (el) checkBoxProgrammingRef.current[pe.id] = el}} type="checkbox" checked={pe.checked}  name={pe.name} onChange={programSkillsChange} />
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
                        <input id={pe.name} ref={(el)=>{if (el) checkBoxDBRef.current[pe.id] = el}} type="checkbox" checked={pe.checked}  name={pe.name} onChange={databaseSkillsChange} />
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