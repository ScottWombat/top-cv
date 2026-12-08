import { useState, useEffect } from 'react'
import { actions, selectPersonInfo } from '~/store/cv-reducer'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '~/store/index';
import { useAppSelector } from '~/store/hooks';
import './index.css';
import {Trash} from '~/components/svg/trash';


export const FileUploader = (props) => {
    //const [isImageUploaded, setIsImageUpload] = useState(false)
    const dispatch = useDispatch<AppDispatch>();
    const [isHovered, setIsHovered] = useState(false);
    const [imageEaseIn, setImageEaseIn] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [imageString, setImageString] = useState('')
    const [fillColor,setFillColor] = useState("#fff")
    const personInfo = useAppSelector(selectPersonInfo)
    useEffect(() => {
        props.uploadStatus(false)
    }, [])
    useEffect(() => {
        // console.log("image file change")
        // console.log(imageString)
        // dispatch(actions.updatePersonalInfo({profileImage: imageString}))
        //const updatePersonInfo = 
        //props.uploadStatus(true)
        //dispatch(actions.updatePersonInfo({...personInfo,profileImage: imageFile}))
    }, [imageFile])
    const onDragOver = (event) => {
        //event.stopPropagation();

        event.preventDefault();
        setIsHovered(true);
    }
    const onDragEnter = (event) => {
        event.preventDefault();
        setIsHovered(true);
    }
    const onDragLeave = () => {
        setIsHovered(false);
    }
    const onFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        //alert
        setIsHovered(false);
        const files = e.dataTransfer.files;
        handleFile(files)
        props.uploadStatus(true)

    }
    const handleFile = (files) => {
        console.log('file')
        // setImageFile(URL.createObjectURL(files[0]))
        // setInterval( () => {
        setImageEaseIn(true)
        //if(files.length > 0){
        //    console.log("enot emtpy")
        //}
        // },1000)


        let reader = new FileReader()
        reader.readAsDataURL(files[0])
        reader.onloadend = () => {
            //console.log('ddddd')
            //console.log(reader.result)
            let result = reader.result

            setImageFile(result)
            //console.log("imag")
            //console.log(result)
            dispatch(actions.updatePersonInfo({ ...personInfo, profileImage: result }))
        }

    }
    const trashOnclick = () => {
         dispatch(actions.updatePersonInfo({ ...personInfo, profileImage: "/images/default-avatar.png" }))
        setImageEaseIn(false)
    }
    const onMouseOver = () =>{
        setFillColor("#FCA40D")
    }
    const onMouseOut = () =>{
        setFillColor("#fff")
    }
    return (
        <div style={{ display: 'inline-flex', marginTop: '5px', height: '200px' }}>
            {/*
            <div className={imageEaseIn ? "ease-out active" : "ease-out"}>
                <div className="img-edge"><img src={imageFile} /></div>
                
                <div style={{ marginTop: '-50px', marginLeft: '150px' }} onClick={trashOnclick}>
                    <i className="fa-solid fa-trash-can font-icon-display" aria-hidden="true"></i>
                </div>
            </div>
            */}
            <div className={imageEaseIn ? 'space' : ''}></div>
            <div
                onDragEnter={onDragEnter}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={(e) => { onFileDrop(e) }}
                style={{
                    width: '200px',
                    height: '200px',
                    border: '2px dotted #FFA500',
                    borderRadius: '0px',
                    backgroundColor: isHovered ? '#e0f7fa' : 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: '2px'

                }}
            >
                <div className="download-svg">
                    <div style={{ textAlign: 'center' }}>
                        <svg width="32px" height="32px" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <div className="file-txt1"> Drop and drop your image here</div>
                    <br />
                    <input id="browse" type="file" accept=".jpg,.jpeg,.png" hidden />
                    <p className="file-txt1">Supports: JPG, JPEG, PNG </p>
                    <p className="file-txt1">(250px * 250px size for Best View)</p>
                </div>
            </div>
             <div className={imageEaseIn ? "ease-out active" : "ease-out"}>
                <div className="img-edge"><img src={imageFile} className="image"/></div>
                
                <div className="trash" onClick={trashOnclick} onMouseOver={onMouseOver} onMouseOut={onMouseOut}>
                    <Trash fillColor={fillColor}/>
                </div>
            </div>
        </div>
    )
}
