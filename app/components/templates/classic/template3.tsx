import * as T from './template3.styled';
import { useAppSelector } from '~/store/hooks';
import { capitalize } from '~/utils/app-utils';
import { selectedLanguages, selectedDbSkills, selectedPersonSkills, selectedProgramSkills, selectedTechnicSkills } from '~/store/cv-reducer';
import { SquareBox, Mobile, Email, Location } from '~/components/svg/quotes';
const Template3 =({ colorScheme, id }) =>{
    const cv = useAppSelector((state: any) => state.cv);
    const selectedPSSkills = useAppSelector(selectedPersonSkills)
    const selectedTCSkills = useAppSelector(selectedTechnicSkills);
    const selectedPMSkills = useAppSelector(selectedProgramSkills);
    const selectedDBSkills = useAppSelector(selectedDbSkills);
    const selectedLang = useAppSelector(selectedLanguages);

    const firstName = cv.personInfo.firstName === null ? "[Your first name]" : capitalize(cv.personInfo.firstName)
    const lastName = cv.personInfo.lastName === null ? "[Your last name]" : capitalize(cv.personInfo.lastName)
    const email = cv.personInfo.email === null ? "[Your your email]" : capitalize(cv.personInfo.email)
    const mobile = cv.personInfo.mobile === null ? "[Your your mobile]" : capitalize(cv.personInfo.mobile)
    const address = cv.personInfo.address === null ? "[Your your address]" : capitalize(cv.personInfo.address)
    const position = cv.personInfo.position === null ? "[Your your position]" : capitalize(cv.personInfo.position)
    return(
        <T.CT3Main bgColor={colorScheme.hex5}>
            <T.Container>
               <T.FullName>{firstName}&nbsp;{lastName}</T.FullName>
               <T.BGImage>
                 <img src={`/images/header/header_bg${id}.png`} />
               </T.BGImage>
               <T.Info>
                <T.Bar><Email/></T.Bar>
                <T.Email>{email}</T.Email>
                <T.Bar><Mobile/></T.Bar>
                <T.Mobile>{mobile}</T.Mobile>
                <T.Bar><Location/></T.Bar>
                <T.Location>{address}</T.Location>
               </T.Info>
               <T.Position>{position}</T.Position>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;CAREER OBJECTIVES</T.Topic>
                <T.Content>
                    <T.UL>
                        <li>ddd</li>
                        <li>eeeee</li>
                    </T.UL>
                </T.Content>
               </T.TopicSection>
               <T.Gap>&nbsp;</T.Gap>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;PROFESSIONAL SUMMARY</T.Topic>
                <T.Content>
                    <T.UL>
                        <li>ddd</li>
                        <li>eeeee</li>
                    </T.UL>
                </T.Content>
               </T.TopicSection>
               <T.Gap>&nbsp;</T.Gap>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;PERSONAL SKILLS</T.Topic>
                <T.Content>
                    <T.HORIZONTAL_UL>
                        {selectedPSSkills.map((ps, index) => (
                            <T.LI>
                                {ps.name}
                            </T.LI>
                        ))}
                    </T.HORIZONTAL_UL>
                </T.Content>
               </T.TopicSection>
               {selectedTCSkills.length > 0 && 
               <>
               <T.Gap>&nbsp;</T.Gap>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;TECHNICAL SKILLS</T.Topic>
                <T.Content>
                    <T.HORIZONTAL_UL>
                        {selectedTCSkills.map((tc, index) => (
                            <T.LI>
                                {tc.name}
                            </T.LI>
                        ))}
                    </T.HORIZONTAL_UL>
                </T.Content>
               </T.TopicSection>
               </>
               }
               {selectedPMSkills.length > 0 && 
               <>
               <T.Gap>&nbsp;</T.Gap>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;PROGRAMMING SKILLS</T.Topic>
                <T.Content>
                    <T.HORIZONTAL_UL>
                        {selectedPMSkills.map((pm, index) => (
                            <T.LI>
                                {pm.name}
                            </T.LI>
                        ))}
                    </T.HORIZONTAL_UL>
                </T.Content>
               </T.TopicSection>
               </>
               }
               {selectedDBSkills.length > 0 && 
               <>
               <T.Gap>&nbsp;</T.Gap>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;DATABASE SKILLS</T.Topic>
                <T.Content>
                    <T.HORIZONTAL_UL>
                        {selectedDBSkills.map((db, index) => (
                            <T.LI>
                                {db.name}
                            </T.LI>
                        ))}
                    </T.HORIZONTAL_UL>
                </T.Content>
               </T.TopicSection>
               </>
               }
               <T.Gap>&nbsp;</T.Gap>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;DATABASE SKILLS</T.Topic>
                <T.Content>
                    <T.HORIZONTAL_UL>
                        {selectedLang.map((lang, index) => (
                            <T.LI>
                                {lang.name}
                            </T.LI>
                        ))}
                    </T.HORIZONTAL_UL>
                </T.Content>
               </T.TopicSection>
               <T.Gap>&nbsp;</T.Gap>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;education</T.Topic>
                <T.Content>
                    <T.HORIZONTAL_UL>
                        {cv.education.map((edu, index) => (
                            <T.LI>
                                {edu.qualification}<br/>
                                {edu.institution}<br/>
                                {edu.startYear}-{edu.endYear}
                            </T.LI>
                        ))}
                    </T.HORIZONTAL_UL>
                </T.Content>
               </T.TopicSection>
               <T.PrintPageBreak/>
               <T.Gap/>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;Work Experience</T.Topic>
                <T.Content>
                    <T.UL>
                        {cv.experiences.map((ex, index) => (
                            <li>
                                {ex.company}&nbsp;-&nbsp;{ex.startYear}-{ex.endYear}<br/>
                                {ex.position}
                                <T.UL>
                                      {ex.duty.map((d, inx) => (
                                        <li id={inx}>{d}</li>
                                    ))}
                                </T.UL>
                            </li>
                        ))}
                    </T.UL>
                </T.Content>
               </T.TopicSection>
                {!cv.referees_skip &&
                <>
                <T.Gap/>
               <T.TopicSection>
                <T.Topic fontColor={colorScheme.hex1}><SquareBox fill={colorScheme.hex1} />&nbsp;References</T.Topic>
                <T.Content>
                    <T.HORIZONTAL_UL>
                        {cv.referees.map((ref, index) => (
                            <T.LI>
                                {ref.name}<br/>
                                {ref.email}<br/>
                                {ref.mobile}
                            </T.LI>
                        ))}
                    </T.HORIZONTAL_UL>
                </T.Content>
               </T.TopicSection>
               </>
                }    
            </T.Container>
        </T.CT3Main>
    )
}

export default Template3;
