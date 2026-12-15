
import * as T from './template3.styed';

import { useAppSelector } from '~/store/hooks';
import { capitalize, upperCase } from '~/utils/app-utils';
import { selectedDbSkills, selectedPersonSkills,selectedProgramSkills,selectedTechnicSkills } from '~/store/cv-reducer';
import { OpenQuote,CloseQuote } from '~/components/svg/quotes';

//import TextureHeaderWrapper from '~/components/texture-header';

const Template3 = ({ colorScheme,id }) =>{
   
    const cv = useAppSelector((state: any) => state.cv);
    const selectedPSSkills = useAppSelector(selectedPersonSkills)
    const selectedTCSkills = useAppSelector(selectedTechnicSkills);
    const selectedPMSkills = useAppSelector(selectedProgramSkills);
    const selectedDBSkills = useAppSelector(selectedDbSkills);
    const firstName = capitalize(cv.personInfo.firstName)
    const lastName = upperCase(cv.personInfo.lastName)
    const fullName = firstName + " " + lastName;
    return(
        <T.Container fontFamily='Poppins'>
            <T.MainHeader >
                {id === "8" &&
                 <>
                 <T.Header1_1 bgColor={colorScheme.hex5}>
                   
                    {cv.career_objectives.map((car)=>
                       <T.QuoteText>
                        <OpenQuote/>&nbsp;&nbsp;{car}&nbsp;&nbsp;<CloseQuote/>
                       </T.QuoteText>
                    )}
                       
                </T.Header1_1>
                
                <T.Header2_1 bgColor={colorScheme.hex5}>&nbsp;</T.Header2_1>
                </>
                }
                {id === "9" &&
                 <>
                 <T.Header1_2 bgColor={colorScheme.hex5}>
                    {cv.career_objectives.map((car)=>
                       <T.QuoteText>
                        <OpenQuote/>&nbsp;&nbsp;{car}&nbsp;&nbsp;<CloseQuote/>
                       </T.QuoteText>
                    )}
                     </T.Header1_2>
                <T.Header2_2 bgColor={colorScheme.hex5}>&nbsp;</T.Header2_2>
                </>
                }
                {id === "10" &&
                <>
                    <T.Header1_3 bgColor={colorScheme.hex5}>
                    {cv.career_objectives.map((car)=>
                       <T.QuoteText>
                        <OpenQuote/>&nbsp;&nbsp;{car}&nbsp;&nbsp;<CloseQuote/>
                       </T.QuoteText>
                    )}
                    
                     </T.Header1_3>
                    <T.Header2_3 bgColor={colorScheme.hex5}>&nbsp;</T.Header2_3>
                </>
                }
                <T.Header2Wrapper>
                <T.CircleContainer >
                    <T.CircleImage src={cv.personInfo.profileImage} bgColor={colorScheme.hex1}/>
                </T.CircleContainer>
                </T.Header2Wrapper>
            </T.MainHeader>
            <T.Row fontWeight='bold' fontSize='2rem'>
                {fullName}
            </T.Row>
             <T.Row>
               <T.Info> {cv.personInfo.email} | {cv.personInfo.mobile} | {cv.personInfo.address}</T.Info>
            </T.Row>
            <T.Row fontFamily='Philosopher' fontSize='1.5rem'>
                {cv.personInfo.position}
            </T.Row>
            <T.RowContentHeader bgColor={colorScheme.hex5}>
                <T.SquareIcon bgColor={colorScheme.hex1}>
                    <T.SquareIconLabel bgColor={colorScheme.hex1}>
                    Professional Summary
                    </T.SquareIconLabel>
                </T.SquareIcon>  
            </T.RowContentHeader>
            <T.RowContent>
               {cv.professional_summary.map((summary) =>
                <T.Paragraph>{summary}</T.Paragraph>                                                    
                )}
            </T.RowContent>
            <T.LineBreak/>
            <T.RowContentHeader bgColor={colorScheme.hex5}>
                <T.SquareIcon bgColor={colorScheme.hex1}>
                    <T.SquareIconLabel bgColor={colorScheme.hex1}>
                    Personal Skills
                    </T.SquareIconLabel>
                </T.SquareIcon>
            </T.RowContentHeader>
            <T.RowContent>
                <T.ListWrapper>
                    
                    {selectedPSSkills.map((ps) =>
                        <T.ListItem><T.Bullet hex1={colorScheme.hex1}/><T.Item>{ps.name}lll</T.Item></T.ListItem>
                    )}
                    
                </T.ListWrapper>
            </T.RowContent>
          
             {selectedTCSkills.length > 0 &&
            <>
            <T.LineBreak/>
            <T.RowContentHeader bgColor={colorScheme.hex5}>
                <T.SquareIcon bgColor={colorScheme.hex1}>
                    <T.SquareIconLabel bgColor={colorScheme.hex1}>
                        Technical Skills
                    </T.SquareIconLabel>
                </T.SquareIcon>   
            </T.RowContentHeader>
            <T.RowContent>
                 <T.ListWrapper>
                    
                    {selectedTCSkills.map((ts) =>
                        <T.ListItem><T.Bullet hex1={colorScheme.hex1}/><T.Item>{ts.name}</T.Item></T.ListItem>
                    )}
                    
                </T.ListWrapper>
            </T.RowContent>
            </>
            }
            
            {selectedPMSkills.length > 0 &&
            <>
              <T.LineBreak/>
            <T.RowContentHeader bgColor={colorScheme.hex5}>
                <T.SquareIcon bgColor={colorScheme.hex1}>
                    <T.SquareIconLabel bgColor={colorScheme.hex1}>Programming Skills</T.SquareIconLabel>
                    
                </T.SquareIcon>
            </T.RowContentHeader>
            <T.RowContent>
                 <T.ListWrapper>
                    {selectedPMSkills.map((ps) =>
                        <T.ListItem><T.Bullet hex1={colorScheme.hex1}/><T.Item>{ps.name}</T.Item></T.ListItem>
                    )}
                </T.ListWrapper>
            </T.RowContent>
           
            </>
            }
         
            {selectedDBSkills.length > 0 &&
            <>
             <T.LineBreak/>
            <T.RowContentHeader bgColor={colorScheme.hex5}>
                <T.SquareIcon bgColor={colorScheme.hex1}>
                     <T.SquareIconLabel bgColor={colorScheme.hex1}>
                    Database Skills
                     </T.SquareIconLabel>
                </T.SquareIcon>
            </T.RowContentHeader>
            <T.RowContent>
                <T.ListWrapper>
                    {selectedDBSkills.map((ds) =>
                        <T.ListItem><T.Bullet hex1={colorScheme.hex1}/><T.Item>{ds.name}</T.Item></T.ListItem>
                    )}
                </T.ListWrapper>
            </T.RowContent>
            </>
            }
            
            <T.LineBreak/>
            <T.RowContentHeader bgColor={colorScheme.hex5}>
                <T.SquareIcon bgColor={colorScheme.hex1}>
                <T.SquareIconLabel bgColor={colorScheme.hex1}>
                    Education
                </T.SquareIconLabel>
                </T.SquareIcon>
            </T.RowContentHeader>
            <T.RowContent>
                {cv.education.map((edu, inx) => 
                <>
                <T.EducationWrapper>
                    <div>{inx+1}.&nbsp;{edu.qualification}&nbsp;in&nbsp;{edu.major}</div><div>{edu.startYear}-{edu.endYear}</div>
                </T.EducationWrapper>
               
                <T.EducationWrapper>
                  <div>{edu.institution}</div><div>&nbsp;</div>
                </T.EducationWrapper>
                 {/*{inx < cv.education.length &&  <T.LineBreak/>}*/}
                </>
                 )}
            </T.RowContent>
            <T.LineBreak/>
            <T.RowContentHeader bgColor={colorScheme.hex5}>
                <T.SquareIcon bgColor={colorScheme.hex1}>
                    <T.SquareIconLabel bgColor={colorScheme.hex1}>
                        Languages
                    </T.SquareIconLabel>
                </T.SquareIcon>
            </T.RowContentHeader>
            <T.RowContent>
                 <T.ListWrapper>
                    
                    {cv.lang.map((lg,index) =>
                        <>
                        {lg.checked &&
                        <T.ListItem><T.Bullet hex1={colorScheme.hex1}/><T.Item>{lg.name}</T.Item></T.ListItem>
                        }
                        </>
                    )}
                    
                </T.ListWrapper>
            </T.RowContent>
            <T.LineBreak/>
            <div className="break_before">
            <T.RowContentHeader bgColor={colorScheme.hex5}>
                <T.SquareIcon bgColor={colorScheme.hex1}>
                <T.SquareIconLabel bgColor={colorScheme.hex1}>
                    Work Experience
                </T.SquareIconLabel>
                </T.SquareIcon>
            </T.RowContentHeader>
            <T.RowContent>
                {cv.experiences.map((exp, inde) => 
                <>
               <T.WorkRowHeader>
                    <T.WorkLeft>{exp.position}</T.WorkLeft>
                    <T.WorkRight>{exp.startYear}-{exp.endYear}</T.WorkRight>
               </T.WorkRowHeader>
               <T.WorkRowHeader>
                    <T.WorkLeft>{exp.company}</T.WorkLeft>
                    <T.WorkRight>{exp.location}</T.WorkRight>
                </T.WorkRowHeader>
                <ul>
                     {exp.duty.map((du, inx) =>
                        <li>{du}</li>
                     )}
                </ul>
                {/*}
                {exp.duty.map((du, inx) =>
                    <T.WorkRowContent>
                        <T.WorkDetail><T.Bullet1 fontColor="#474747" />&nbsp;&nbsp;{du}</T.WorkDetail>
                    </T.WorkRowContent>
                )}
                */}
               </>
                )}
            </T.RowContent>
            </div>
            <T.LineBreak/>
            {!cv.referees_skip &&
            <>
            <T.RowContentHeader bgColor={colorScheme.hex5}>
                <T.SquareIcon bgColor={colorScheme.hex1}>
                     <T.SquareIconLabel bgColor={colorScheme.hex1}>
                    References
                     </T.SquareIconLabel>
                </T.SquareIcon>
            </T.RowContentHeader>
            <T.RowContent>
                <T.ReferenceContainer>
                    {cv.referees.map((ref,idx) =>
                    <T.Reference>
                        <div>{idx+1}. &nbsp;{ref.name}</div>
                        <div>{ref.email}</div>
                        <div>{ref.mobile}</div>
                    </T.Reference>

                    )}
                </T.ReferenceContainer>
            </T.RowContent>
            </>
            }
        </T.Container>
    )
}
export default Template3;