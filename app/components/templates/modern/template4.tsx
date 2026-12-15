import {useState} from 'react';
import { capitalize, upperCase } from '~//utils/app-utils';
import {  selectedLanguages, selectedDbSkills, selectedPersonSkills,selectedProgramSkills,selectedTechnicSkills } from '~/store/cv-reducer';
import {useAppSelector } from '~/store/hooks';
import styles from './template4.module.css';
import * as A from './app.styled';
//import * as M from '@components/templates/master-styled';
import * as T from './template4.styled';

const Template4 = ({colorScheme,id}) => {
   
    const cv = useAppSelector((state: any) => state.cv);
    const selectedPSSkills = useAppSelector(selectedPersonSkills)
    const selectedTCSkills = useAppSelector(selectedTechnicSkills);
    const selectedPMSkills = useAppSelector(selectedProgramSkills);
    const selectedDBSkills = useAppSelector(selectedDbSkills);
    const selectedLang  = useAppSelector(selectedLanguages)
    const firstName = capitalize(cv.personInfo.firstName)
    const lastName = upperCase(cv.personInfo.lastName)
    return(
    <T.TemplateContainer>
        <T.LeftSection>

           {id === "11" && <T.LeftAngle fontColor={colorScheme.hex1} bgColor={colorScheme.hex4}/>}
           {id === "12" && <T.RightAngle fontColor={colorScheme.hex1} bgColor={colorScheme.hex4}/>}
           {id === "13" && <T.CenterSquare fontColor={colorScheme.hex1} bgColor={colorScheme.hex4}/>}
           <T.OverLay>
           <T.CircleContainer>
                <T.CircleImage src={cv.personInfo.profileImage}/>
           </T.CircleContainer>
           <T.NameWrapper>
            <T.FName>{firstName}</T.FName> 
            <T.LName>{lastName}</T.LName>
            <T.Position>{cv.personInfo.position}</T.Position>
            </T.NameWrapper>
            <T.HeaderWrapper>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                <T.TopicName fontColor={colorScheme.hex1}>Contact</T.TopicName>
            </T.HeaderWrapper>
             <T.ContactWrapper>
            <A.StyledList ulStyle={'square'}>
                <A.YAxisStyledItem>{cv.personInfo.email}</A.YAxisStyledItem>
                <A.YAxisStyledItem>{cv.personInfo.mobile}</A.YAxisStyledItem>
                 <A.YAxisStyledItem>{cv.personInfo.address}</A.YAxisStyledItem>
            </A.StyledList>
            </T.ContactWrapper>
            <T.HeaderWrapper>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                <T.TopicName fontColor={colorScheme.hex1}>Education</T.TopicName>
            </T.HeaderWrapper>
             {cv.education.map((edu, ref) => (
            <T.ContactWrapper>
              <A.RowWrapper> 
              <A.DivBullet/>
              <A.RowContent>
              <b>{edu.startYear}-{edu.endYear}</b><br/>{edu.qualification}<br/>{edu.major}<br/>{edu.institution}
              </A.RowContent>
              </A.RowWrapper>
            </T.ContactWrapper>
            ))}
            <T.HeaderWrapper>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                 <T.TopicName fontColor={colorScheme.hex1}>Languages</T.TopicName>
            </T.HeaderWrapper>
             <T.ContactWrapper>
            <A.StyledList ulStyle={'square'}>
                {selectedLang.map((lang, ref) => (
                <A.YAxisStyledItem>{lang.name}</A.YAxisStyledItem>
                ))}
            </A.StyledList>
            </T.ContactWrapper>
            {!cv.referees_skip &&
            <>
            <T.HeaderWrapper>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                 <T.TopicName fontColor={colorScheme.hex1}>References</T.TopicName>
            </T.HeaderWrapper>
              {cv.referees.map((re, ref) => (
                    <T.ContactWrapper>
                    <A.RowWrapper> 
                    <A.DivBullet/>
                    <A.RowContent>
                    <b>{re.name}</b><br/>{re.email}<br/>{re.mobile}
                    </A.RowContent>
                    </A.RowWrapper>
                    </T.ContactWrapper>
                ))}
            </>
            }
           </T.OverLay>
        </T.LeftSection>
        <T.RightSection>
            <T.HeaderWrapper marginRight={'55px'}>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                 <T.TopicName fontColor={colorScheme.hex1}>Career Objectives</T.TopicName>
            </T.HeaderWrapper>
              {cv.career_objectives.map((career,index) =>  
                <>
                <T.ContactWrapper1 >
                {career}
                </T.ContactWrapper1>
                {index +1 < cv.career_objectives.length && <br/>}
                </>
                )}
             
             <T.HeaderWrapper marginRight={'55px'}>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                 <T.TopicName fontColor={colorScheme.hex1}>Professional Summary</T.TopicName>
            </T.HeaderWrapper>
              {cv.professional_summary.map((pro,index) =>  
                <>
                <T.ContactWrapper1 >
                {pro}
                </T.ContactWrapper1>
                {index +1 < cv.professional_summary.length && <br/>}
                </>
                )}
             <T.HeaderWrapper marginRight={'55px'}>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                 <T.TopicName fontColor={colorScheme.hex1}>Personal Skills</T.TopicName>
            </T.HeaderWrapper>
            <T.ContactWrapper2>
                   {selectedPSSkills.map((skill, index) => 
                        <A.RowWrapper>
                        <A.DivBullet/><A.RowContent width='210px'>{skill.name}</A.RowContent>
                       </A.RowWrapper>
                   )}
            </T.ContactWrapper2>
            {selectedTCSkills.length > 0 &&
            <>
            <T.HeaderWrapper marginRight={'55px'}>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                 <T.TopicName fontColor={colorScheme.hex1}>Technical Skills</T.TopicName>
            </T.HeaderWrapper>
            <T.ContactWrapper2>
                   {selectedTCSkills.map((tec, index) => 
                        <A.RowWrapper>
                        <A.DivBullet/><A.RowContent width='210px'>{tec.name}</A.RowContent>
                       </A.RowWrapper>
                   )}
            </T.ContactWrapper2>
            </>
            }
            {selectedPMSkills.length > 0 &&
            <>
            <T.HeaderWrapper marginRight={'55px'}>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                 <T.TopicName fontColor={colorScheme.hex1}>Programming Skills</T.TopicName>
            </T.HeaderWrapper>
            <T.ContactWrapper2>
                   {selectedPMSkills.map((pro, index) => 
                        <A.RowWrapper>
                        <A.DivBullet/><A.RowContent width='210px'>{pro.name}</A.RowContent>
                       </A.RowWrapper>
                   )}
            </T.ContactWrapper2>
            </>
            }
            {selectedDBSkills.length > 0 &&
            <>
            <T.HeaderWrapper marginRight={'55px'}>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                 <T.TopicName fontColor={colorScheme.hex1}>Database Skills</T.TopicName>
            </T.HeaderWrapper>
            <T.ContactWrapper2>
                   {selectedDBSkills.map((db, index) => 
                        <A.RowWrapper>
                        <A.DivBullet/><A.RowContent width='210px'>{db.name}</A.RowContent>
                       </A.RowWrapper>
                   )}
            </T.ContactWrapper2>
            </>
            }
            <div className="break_before">
            <T.HeaderWrapper marginRight={'55px'}>
                <A.StyledIcon className={'fa-solid fa-circle-notch'} fontColor={colorScheme.hex1}/>&nbsp;
                 <T.TopicName fontColor={colorScheme.hex1}>Work Experience</T.TopicName>
            </T.HeaderWrapper>
             <T.ContactWrapper2>
                  {cv.experiences.map((exp, index) => 
                    <>
                    <T.ExperiencTitleWrapper>           
                        <T.WorkTag>{exp.company}</T.WorkTag>
                        <T.WorkTag textAlign={'right'}>{exp.startYear}-{exp.endYear}</T.WorkTag>
                    </T.ExperiencTitleWrapper>
                    <T.ExperienceCompany>
                        {exp.position}
                    </T.ExperienceCompany>
                    <T.Experience>
                        
                         {exp.duty.map((du,inx) =>(
                             <A.RowWrapper>
                        <A.DivBullet/><A.RowContent width={'100%'}>{du}</A.RowContent>
                       </A.RowWrapper>
                         ))}    
                    </T.Experience>
                    </>
                  )}
             </T.ContactWrapper2>
             </div>
        </T.RightSection>
    </T.TemplateContainer>
    )
}

export default Template4;