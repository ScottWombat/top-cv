//import * as T from './template43.styled';

import * as T from './template7.styled';
import * as A from '../app.styled';
import { useAppSelector } from '~/store/hooks';
import { selectedLanguages,selectedDbSkills, selectedPersonSkills, selectedProgramSkills, selectedTechnicSkills } from '~/store/cv-reducer';
import { capitalize, upperCase } from '~/utils/app-utils';
const Template43 = ({ colorScheme }) => {
    const cv = useAppSelector((state: any) => state.cv);
    const selectedPSSkills = useAppSelector(selectedPersonSkills)
    const selectedTCSkills = useAppSelector(selectedTechnicSkills);
    const selectedPMSkills = useAppSelector(selectedProgramSkills);
    const selectedDBSkills = useAppSelector(selectedDbSkills);
    const selectedLang = useAppSelector(selectedLanguages);
    const firstName = capitalize(cv.personInfo.firstName)
    const lastName = upperCase(cv.personInfo.lastName)
    return (
        <T.ResumeContainer>
            <T.Left bgColor={colorScheme.hex5}>
                {/*
                <T.ImageWrapper>
                  <T.ImageEdge>
                    <T.Image src='/images/male1.png'/>
                  </T.ImageEdge>
                </T.ImageWrapper>
                */}
                <A.Empty height={'45px'} />
                <T.RowLeftHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} /><T.Header fontColor={colorScheme.hex1}>Career Objectives</T.Header>
                </T.RowLeftHeader>
                <T.ULWrapper>
                <T.UL>
                      {cv.career_objectives.map((objective, index) => (
                        <T.LI>{objective}</T.LI>
                      ))}
                </T.UL>
                </T.ULWrapper>
                <A.Empty height={'5px'} />
                <T.RowLeftHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} /><T.Header fontColor={colorScheme.hex1}>Professional Summary</T.Header>
                </T.RowLeftHeader>
                 <T.ULWrapper>
                <T.UL>
                      {cv.professional_summary.map((summary, index) => (
                        <T.LI>{summary}</T.LI>
                      ))}
                </T.UL>
                </T.ULWrapper>
                <T.RowLeftHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} /><T.Header fontColor={colorScheme.hex1}>Personal Skills</T.Header>
                </T.RowLeftHeader>
                <T.ULWrapper>
                <T.UL>
                    {selectedPSSkills.map((ps, index) => (
                        <T.LI>{ps.name}</T.LI>
                    ))}
                </T.UL>
                </T.ULWrapper>
                 {selectedTCSkills.length > 0 &&
                 <>
                <T.RowLeftHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} /><T.Header fontColor={colorScheme.hex1}>Technical Skills</T.Header>
                </T.RowLeftHeader>
                 <T.ULWrapper>
                <T.UL>
                    {selectedTCSkills.map((tc, index) => (
                        <T.LI>{tc.name}</T.LI>
                    ))}
                </T.UL>
                </T.ULWrapper>
                </>}
                {selectedPMSkills.length > 0 &&
                <>
                <T.RowLeftHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} /><T.Header fontColor={colorScheme.hex1}>Programming Skills</T.Header>
                </T.RowLeftHeader>
                 <T.ULWrapper>
                <T.UL>
                    {selectedPMSkills.map((pm, index) => (
                        <T.LI>{pm.name}</T.LI>
                    ))}
                </T.UL>
                </T.ULWrapper>
                <T.RowLeftHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} /><T.Header fontColor={colorScheme.hex1}>Database Skills</T.Header>
                </T.RowLeftHeader >
                <T.ULWrapper>
                <T.UL>
                    {selectedDBSkills.map((db, index) => (
                        <T.LI>{db.name}</T.LI>
                    ))}
                </T.UL>
                </T.ULWrapper>     
                </>
                }
                <div className="break_before">
                <T.RowLeftHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} /><T.Header fontColor={colorScheme.hex1}>Work Experience</T.Header>
                </T.RowLeftHeader>
                <T.ULWrapper>
                <T.UL>
                 {cv.experiences.map((exp, index) => (
                    <>
                   
                    <T.LI><T.Bold>{exp.company}<br/>{exp.position}&nbsp;&nbsp;{exp.startYear}-{exp.endYear}</T.Bold>
                     Responsibilities:<br/>
                    <T.SubULWrapper>
                        <ul>
                               {exp.duty.map((d,inx) =>(
                                                    <li id={inx}>{d}</li>
                                ))}    
                        </ul>
                        <br/>
                    </T.SubULWrapper>
                    </T.LI>
                    
                    </>
                 ))}
                 </T.UL>
                </T.ULWrapper>
                </div>
            </T.Left>
            <T.Right>
                <A.Empty height={'45px'} />
                <T.ImageWrapper>
                    <T.Image src={cv.personInfo.profileImage} fontColor={colorScheme.hex1} />
                </T.ImageWrapper>
                <T.Name>{firstName}&nbsp;{lastName}</T.Name>
                <T.Position>{cv.personInfo.position}</T.Position>
                <T.RowRightHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} />
                    <T.Header fontColor={colorScheme.hex1}>Contact</T.Header>
                </T.RowRightHeader>
                <T.RightUL>
                    <li className="marginLeft">{cv.personInfo.email}</li>
                    <li className="marginLeft">{cv.personInfo.mobile}</li>
                    <li className="marginLeft">{cv.personInfo.address}</li>
                </T.RightUL>
                <T.RowRightHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} /><T.Header fontColor={colorScheme.hex1}>Education</T.Header>
                </T.RowRightHeader>
                 {cv.education.map((edu) =>
                <T.RightUL>
                    <li >{edu.qualification}<br/>{edu.major}<br />{edu.institution}<br />{edu.startYear}-{edu.endYear}</li>
              
                </T.RightUL>
                 )}
                <T.RowRightHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} />
                    <T.Header fontColor={colorScheme.hex1}>Languages</T.Header>
                </T.RowRightHeader>
                 {selectedLang.map((ref, index) => (                    
                <T.RightUL>
                    <li>{ref.name}</li>
                </T.RightUL>
                ))}
                {!cv.referees_skip &&
                <>
                <T.RowRightHeader borderColor={colorScheme.hex4}>
                    <T.SquareIcon fontColor={colorScheme.hex1} />
                    <T.Header fontColor={colorScheme.hex1}>References</T.Header>
                </T.RowRightHeader>
                 {cv.referees.map((ref) =>
                <T.RightUL>
                    <li className="marginLeft">{ref.name}<br />{ref.email}<br />{ref.mobile}</li>
                  
                </T.RightUL>
                )}
                </>
                }
            </T.Right>

        </T.ResumeContainer>
    )
}
export default Template43;