import { useAppSelector } from '~/store/hooks';
import { selectPersonInfo } from '~/store/cv-reducer'

export const validatePersonInfo = (personInfo) =>{
    console.log(personInfo)
    let invalid = false
    if(personInfo.position === null &&
               personInfo.firstName === null &&
               personInfo.lastName === null &&
               personInfo.mobile === null &&
               personInfo.email === null &&
               personInfo.address === null){
        invalid = true;
    }else{
        invalid = false;
    }
    return invalid;
}