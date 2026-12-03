import './languages.css';
import './form.css';
import '~/components/steps/step-form.css';
import '~/components/css/master.css';
import '~/components/steps/step.css'
import { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '~/store/index';
import { useAppSelector } from '~/store/hooks';
import { actions, selectLanguages, selectLanguagesSorted,addOtherLanguage, filterSelectedLanguages } from '~/store/cv-reducer';
import { RedMsg } from '../message';


export enum LanguageStatus{
    Idle = "IDLE", Valid = "VALID", Invalid = "INVALID"
}

const Languages = ({ ref, langError, onAction }) => {

    const sortedLanguages = useAppSelector(selectLanguagesSorted)
    const languageCheckBoxRef = useRef<HTMLInputElement[]>([])
    const languageInputRef = useRef(null)
    const dispatch = useDispatch<AppDispatch>()

    const [isOtherOpen, setIsOtherOpen] = useState(false)
    const [languagesState, setLanguagesState] = useState(LanguageStatus.Idle)
  
    const showErrMessage = (langError) => {
        if (!langError) {
            setLanguagesState(LanguageStatus.Invalid)
        } else {
            setLanguagesState(LanguageStatus.Idle)
        }
    }
    useImperativeHandle(ref, () => ({
        triggerChildFunction: showErrMessage
    }))


    const onChange = (e) => {
        //e.preventDefault();
        const { id,name } = e.target;
        if (name === 'Other Language') {
            setIsOtherOpen(!isOtherOpen)
        } else {
            dispatch(actions.updateLanguage({id:id,name:{name}, checked:e.target.checked}))
        
        }

    }
    const addOtherLanguage = (e) => {
        e.preventDefault();
       
        const otherInput = languageInputRef.current.value
        const new_id = 100 - sortedLanguages.length;
        dispatch(actions.addOtherLanguage({id:new_id,name:otherInput,checked:true}))
        setIsOtherOpen(!isOtherOpen);
        languageInputRef.current.value='';
    }
    

    return (
        <div className='ref-language-wrapper'>
            <div className='header-row-wrapper'>
                <div className="lbl-wrapper">
                    <label className="step-title">Languages<span className="asterick">*</span></label>
                    <label className="error-msg">&nbsp;</label>
                </div>
                <div className="lbl-wrapper">
                    <label className="lbl-title">&nbsp;</label>
                    <label className="error-msg">
                        {languagesState === LanguageStatus.Idle && <></>}
                        {languagesState === LanguageStatus.Valid && <></>}
                        {languagesState === LanguageStatus.Invalid && <RedMsg>{'Language is required'}</RedMsg>}
                    </label>

                </div>
            </div>
           
            <br />

            <div className="lang-container">
                {sortedLanguages.map((item, index) => (
                    <div className="formGroup1" key={index}>
                        <input type="checkbox"
                            ref={(el) => { if (el) languageCheckBoxRef.current[index] = el }}
                            value={item.name}
                            id={item.name}
                            name={item.name}
                            onChange={onChange}
                            defaultChecked={item.checked} />
                        <label htmlFor={item.name}>{item.name}</label>
                    </div>
                ))}
            </div>
            
          <div className={`skills-slide-container ${isOtherOpen ? "open" : ""}`}>
                <div className="button-wrapper1">
                    <label className="lbl-title" >Add New Language</label>
                    <label className="error-msg">&nbsp;</label>
                </div>
               
                <div className="row-wrapper-other">
                    <input ref={languageInputRef} type='text' className='input-field1' placeholder='Please enter your language' />
                    <button className="short-btn" onClick={addOtherLanguage}>Add Other Skill</button>
                    <button className="short-btn" onClick={(e)=> setIsOtherOpen(!isOtherOpen)}>Cancel</button>
                </div>
            </div>
            
        </div>
    )
};

export default Languages;