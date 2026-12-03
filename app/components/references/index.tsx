import { useState, useEffect, useRef, useImperativeHandle } from 'react';
import './references.css';
import '~/components/steps/step-form.css';
import '~/components/css/master.css';
import { useDispatch} from 'react-redux';
import { AppDispatch } from '~/store/index';
import { useAppSelector } from '~/store/hooks';
import { actions, selectReferees } from '~/store/cv-reducer';
import { validateForm } from './form-validation';
import { RedMsg } from '../message';
//import { validateRefereeForm, validateForm } from '~/components/validate-form';
export enum ReferenceStatus {
    Idle = "IDLE", Valid = "VALID", Invalid = "INVALID"
}
export interface RefForm{
    name_1: string
    email_1?: string
    mobile_1: string
}
const References = ({ ref }) => {
    const dispatch = useDispatch<AppDispatch>();
    const [referencesState, setReferencesState] = useState(ReferenceStatus.Idle)
    const refereesData = useAppSelector(selectReferees)
    // const { count } = useSelector((state) => state.cv.referees);
    const name1_Ref = useRef(null);
    const email1_Ref = useRef(null);
    const mobile1_Ref = useRef(null)
    
   
    const [isOpen, setIsOpen] = useState(true);
    
    const [referees, setReferees] = useState([]);
    const [refereesStatus, setRefereesStatus] = useState<boolean>(false);
  
    const [formData,setFormData] = useState({name:null,email:null,mobile:null})
    const [errs, setErrs] = useState(
        { name_1: null, email_1: null, mobile_1: null }
    )
    
    useImperativeHandle(ref, () => ({
        triggerChildFunction: onRefereeMessage
    }))
    const onRefereeMessage = (refereesStatus) => {
        console.log("OnrefereeMessage")
        console.log(refereesStatus)
        setRefereesStatus(refereesStatus)
        if (!refereesStatus) {
            //setMsg("Language is requireddddd")
            //setHtmlString(`<p>Referee is required`)
            setReferencesState(ReferenceStatus.Invalid)
        } else {
            //setHtmlString(`<div>\u2713</div>`)
             setReferencesState(ReferenceStatus.Valid)
        }
    }
    
    const skipOnClick = () => {
        setIsOpen(!isOpen)
        dispatch(actions.updateRefereesSkipStatus())
    };
    const handleChange = (e) => {

        const { id, name, value } = e.target;
        let err = validateForm(name, value);
        
        setErrs((prevError) => ({
            ...prevError,
            [id]: (err !== '' ? <>{err}</> : <div className="check-mark">{'\u2713'}</div>)
        }))
        
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }))

    };
   
    const addReferee = (e) => {
        e.preventDefault();
        
        if(formData.name=== null){
             setReferencesState(ReferenceStatus.Invalid)
             return;
        }
       if(formData.email === null){
             setReferencesState(ReferenceStatus.Invalid)
             return;
        }
        if(formData.mobile === null){
             setReferencesState(ReferenceStatus.Invalid)
             return;
        }
        
        dispatch(actions.addReferee(formData))
        setReferencesState(ReferenceStatus.Idle)
        if (name1_Ref.current) {
            name1_Ref.current.value = ''; // Clears the DOM element directly
        }
        if (email1_Ref.current) {
            email1_Ref.current.value = ''; // Clears the DOM element directly
        }
         if (mobile1_Ref.current) {
            mobile1_Ref.current.value = ''; // Clears the DOM element directly
        }
        setErrs({ name_1: '', email_1: '', mobile_1: '' })
        
    }
    const resetReferee = (e) => {
        e.preventDefault();
        dispatch(actions.resetReferees())
        //setReferees([])
        name1_Ref.current.value = "";
        mobile1_Ref.current.value = "";
        email1_Ref.current.value = "";
        
    }
    const removeReferee = (id) => {
        dispatch(actions.removeReferee({ 'id': id }))
        let newArray = referees.filter((_, index) => index !== id)
        setReferees(newArray)
    }
    const onFocus = (e)=>{
        setReferencesState(ReferenceStatus.Idle)
    }
    return (
        <div className='ref-container'>
            <span className='ref-skip'>
                <div className='step-title'>References</div>
                <div className="ref-skip-group">
                    <input type="checkbox" id="skip1" onClick={skipOnClick} />
                    <label htmlFor="skip1">Skip</label>
                </div>
            </span>
            <div className={`slide-container ${isOpen ? "open" : ""}`}>
                <div className='header-row-wrapper'>
                    <div className="lbl-wrapper">
                        <label className="lbl-title">Name<span className="asterick">*</span></label>
                        <label className="error-msg">&nbsp;</label>
                    </div>
                    <div className="lbl-wrapper">
                        <label className="lbl-title">&nbsp;</label>
                        <label className="error-msg">
                            {referencesState === ReferenceStatus.Idle && <></>}
                            {referencesState === ReferenceStatus.Valid && <></>}
                            {referencesState === ReferenceStatus.Invalid && <RedMsg>{'Refereree is required'}</RedMsg>}
                        </label>
                    </div>
                </div>

                <div className='header-row-wrapper'>
                    <div className="lbl-wrapper">
                        <label className="lbl-title">Name<span className="asterick">*</span></label>
                        <label className="error-msg">&nbsp;</label>
                    </div>
                    <div className="lbl-wrapper">
                        <label className="lbl-title">&nbsp;</label>
                        <label className="error-msg">{errs.name_1}
                        </label>
                    </div>
                </div>
                <div className="row-wrapper">
                    <input ref={name1_Ref} 
                    key={'name_1'} id="name_1" 
                    name="name" defaultValue={formData.name} 
                    onBlur={handleChange} type='text' 
                    onFocus={onFocus}
                    className='input-field' placeholder='Your referee name' />
                </div>
                <div className='header-row-wrapper'>
                    <div className="lbl-wrapper">
                        <label className="lbl-title">Email<span className="asterick">*</span></label>
                        <label className="error-msg">{errs.email_1}</label>
                    </div>
                    <div className="lbl-wrapper">
                        <label className="lbl-title">Mobile<span className="asterick">*</span></label>
                        <label className="error-msg">{errs.mobile_1}</label>
                    </div>
                </div>
                <div className="row-wrapper">
                    <input onFocus={onFocus} ref={email1_Ref} key={'email_1'} id="email_1" name="email" defaultValue={formData.email} onBlur={handleChange} type='text' className='input-field' placeholder='Your referee email' />
                    <input onFocus={onFocus} ref={mobile1_Ref} key={'mobile_1'} id="mobile_1" name="mobile" defaultValue={formData.mobile} onBlur={handleChange} type='text' className='input-field' placeholder='Your referee mobile' />
                </div>

                <div className="reference-row-wrapper">
                    <button className="short-btn" onClick={addReferee}>Add Referee</button>
                    <button className="short-btn" onClick={resetReferee}>Reset Referee</button>
                </div>

            </div>
            
        </div >
    )

}
export default References;