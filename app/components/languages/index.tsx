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
    //console.log("DD")
    // console.log(langError)
    const languages1 = useAppSelector(selectLanguages)
    const sortedLanguages = useAppSelector(selectLanguagesSorted)
    const languageCheckBoxRef = useRef<HTMLInputElement[]>([])
    const languageInputRef = useRef(null)
    const dispatch = useDispatch<AppDispatch>()
    //const [isSelected, setIsSelected] = useState(false)
    const otherRef = useRef(null);
    const [isOtherOpen, setIsOtherOpen] = useState(false)
    const [isSkip, setIsSkip] = useState(false)
    const [langInput, setLangInput] = useState("");
    const [isChecked, setIsChecked] = useState(false);
    //const [msg, setMsg] = useState<string>('');
    //const [selectedItems, setSelectedItems] = useState([]);
    //const [items, setItems] = useState(languagesData)
    //const [items, setItems] = useState(languages)
    // const [txt, setTxt] = useState(null)
    // const [errorStatus,setErrorStatus] = useState<Status>(Status.Idle);
    //const [langStatus, setLangStatus] = useState<boolean>(false)
    //const [htmlString, setHtmlString] = useState<string>(`<p>&nbsp;</p>`)
    const [languagesState, setLanguagesState] = useState(LanguageStatus.Idle)
    /*
    useEffect(()=>{
        setMsg("");
    },[])
    
    useEffect(()=>{
        let langs: any[] =languages.filter((lang) => lang.checked == true).map((lang)=> lang.name)
        if(langs.length == 0 ){
            
        }else{
           
            
        }
    },[items,errorStatus])
    useEffect(()=>{
      
    },[errorStatus])
    */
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

    /*
    useEffect(() => {

        let newArray = items.filter((item, i) => item.checked === true)
        if (newArray.length === 0) {
            setIsChecked(false);
            setTxt("Language is required")
        } else {
            setIsChecked(true)
        }
    }, [items]);
    */
    useEffect(() => {
       // languageInputRef.current[12].checked = isOtherOpen ? true : false;
    }, [isOtherOpen])


    const onChange = (e) => {
        //e.preventDefault();
        const { id,name } = e.target;
        //setErrorStatus(!errorStatus)
        if (name === 'Other Language') {
            setIsOtherOpen(!isOtherOpen)
           // dispatch(actions.updateLanguage(name))
        } else {
            alert("ddd")
            alert(name)
            dispatch(actions.updateLanguage({id:id,name:{name}, checked:e.target.checked}))
        
        }

    }
    const addOtherLanguage = (e) => {
        e.preventDefault();
        alert('ddd')
        const otherInput = languageInputRef.current.value
        const new_id = 100 - sortedLanguages.length;
        dispatch(actions.addOtherLanguage({id:new_id,name:otherInput,checked:true}))
        setIsOtherOpen(!isOtherOpen);
        languageInputRef.current.value='';
    }
    //const skipOnClick = (e) => {
     //   setIsSkip(!isSkip)
        //alert('d')
   //}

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
            {/*
            <br />
            <div className="lang-container">
                {languages.map((item, index) => (
                    <div className="formGroup1">
                        <input type="checkbox"
                            ref={(el) => { if (el) languageCheckBoxRef.current[index] = el }}
                            value={item.name}
                            id={item.name}
                            name={item.name}
                            onChange={onChange}
                            defaultChecked={item.checked}/>
                        checked={item.checked ? true : false} />
                        <label htmlFor={item.name}>{item.name}</label>
                    </div>
                ))}
            </div>
            */}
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
                        {/*checked={item.checked ? true : false} />*/}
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