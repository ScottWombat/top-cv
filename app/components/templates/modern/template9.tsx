import * as T from './template9.styled';
import * as A from '../app.styled';
import { capitalize, upperCase } from '~/utils/app-utils';
import { useAppSelector } from '~/store/hooks';
import { selectedLanguages,selectedDbSkills, selectedPersonSkills,selectedProgramSkills,selectedTechnicSkills } from '~/store/cv-reducer';
import { SquareBox,Mobile,Email,Location } from '~/components/svg/quotes';
const Template9 = ({ colorScheme }) => {
    const cv = useAppSelector((state: any) => state.cv);
    const selectedPSSkills = useAppSelector(selectedPersonSkills)
    const selectedTCSkills = useAppSelector(selectedTechnicSkills);
    const selectedPMSkills = useAppSelector(selectedProgramSkills);
    const selectedDBSkills = useAppSelector(selectedDbSkills);
    const selectedLang = useAppSelector(selectedLanguages);
    const firstName = capitalize(cv.personInfo.firstName)
    const lastName = upperCase(cv.personInfo.lastName)
    return (
        <T.TemplateContainer>
            
            <T.CircleLayer>
                <T.BigCircle bgColor={colorScheme.hex3} />
                <T.SmallCircle bgColor={colorScheme.hex4} />
            </T.CircleLayer>
            
            <T.ContentLayer>
                <A.Empty height={'35px'} />
                <T.ImageWrapper src={cv.personInfo.profileImage} />
                <T.FullName color={colorScheme.hex1}>{firstName}&nbsp;{lastName}</T.FullName>
                <T.Role>{cv.personInfo.position}</T.Role>
                <T.Info><Email/>&nbsp;<T.InfoLabel>{cv.personInfo.email}</T.InfoLabel><Mobile/><T.InfoLabel>{cv.personInfo.mobile}</T.InfoLabel><Location/><T.InfoLabel>{cv.personInfo.address}</T.InfoLabel></T.Info>
               <A.Empty height={'15px'} />
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;
                    <T.Header color={colorScheme.hex1}>Career Objectives</T.Header>
                </T.Row>
                <T.Row>
                    <T.Content>
                        {cv.career_objectives.map((objective, index) => (
                                                <T.Paragraph>
                                                    {objective}
                                                </T.Paragraph>
                                            ))}
                    </T.Content>
                </T.Row>
                <A.Empty/>
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;
                    <T.Header color={colorScheme.hex1}>Professional Summary</T.Header>
                </T.Row>
                <T.Row>
                    <T.Content>
                         {cv.professional_summary.map((summary, index) => (
                                                <T.Paragraph>
                                                    {summary}
                                                </T.Paragraph>
                                            ))}
                    </T.Content>
                </T.Row>
                <A.Empty/>
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;
                    <T.Header color={colorScheme.hex1}>Personal Skills</T.Header>
                </T.Row>
                <T.Row>
                    <T.Content>
                        <T.SkillGroup>
                            {selectedPSSkills.map((per, index) => (
                                <div style={{ display: 'inline-flex', gap: '10px' }}>
                                    <T.Bullet />
                                    <T.SkillContent>{per.name}</T.SkillContent>
                                </div>
                            ))}
                        </T.SkillGroup>
                    </T.Content>
                </T.Row>
                 {selectedTCSkills.length > 0 &&
                 <>
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;
                    <T.Header color={colorScheme.hex1}>Technical Skills</T.Header>
                </T.Row>
                <T.Row>
                    <T.Content>
                         <T.SkillGroup>
                            {selectedTCSkills.map((tec, index) => (
                                <div style={{ display: 'inline-flex', gap: '10px' }}>
                                    <T.Bullet />
                                    <T.SkillContent>{tec.name}</T.SkillContent>
                                </div>
                            ))}
                        </T.SkillGroup>
                    </T.Content>
                </T.Row>
                </>
                }
                {selectedPMSkills.length > 0 &&
                <>
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;      
                    <T.Header color={colorScheme.hex1}>Programming Skills</T.Header>
                </T.Row>
                <T.Row>
                    <T.Content>
                         <T.SkillGroup>
                            {selectedPMSkills.map((pro, index) => (
                                <div style={{ display: 'inline-flex', gap: '10px' }}>
                                    <T.Bullet />
                                    <T.SkillContent>{pro.name}</T.SkillContent>
                                </div>
                            ))}
                        </T.SkillGroup>
                    </T.Content>
                </T.Row>
                </>
                        }
                 {selectedDBSkills.length > 0 &&
                <>
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;
                    <T.Header color={colorScheme.hex1}>Database Skills</T.Header>
                </T.Row>
                <T.Row>
                    <T.Content>
                         <T.SkillGroup>
                            {selectedDBSkills.map((dat, index) => (
                                <div style={{ display: 'inline-flex', gap: '10px' }}>
                                    <T.Bullet />
                                    <T.SkillContent>{dat.name}</T.SkillContent>
                                </div>
                            ))}
                        </T.SkillGroup>
                    </T.Content>
                </T.Row>
                </>
                }
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;
                    <T.Header color={colorScheme.hex1}>Education</T.Header>
                </T.Row>
                <T.Row>
                    <T.Content>
                        <T.EducationGroup>
                            {cv.education.map((edu, index) => (
                                     <div style={{ display: 'inline-flex', gap: '10px' }}>
                                    <T.Bullet />
                                    <T.SkillContent width={'220px'}>{edu.qualification}<br/>{edu.major}<br/>{edu.startYear}-{edu.endYear}</T.SkillContent>
                                    </div>
                            ))}
                        </T.EducationGroup>
                    </T.Content>
                </T.Row>
                {cv.education.length > 0 && <A.Empty height="25px"/>}
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;
                    <T.Header color={colorScheme.hex1}>Work Experience</T.Header>
                </T.Row>
               <A.Empty/>
                <T.Row>
                    <T.Content>
                         {cv.experiences.map((exp, index) => (
                                               <>
                                                <T.ExperiencTitleWrapper>
                                                <div style={{ width: '50%',fontWeight:'bold' }}>{exp.company}</div>
                                                <div style={{ width: '50%', fontWeight:'bold',textAlign: 'right' }}>{exp.startYear}-{exp.endYear}</div>
                                                 </T.ExperiencTitleWrapper>
                                                 <T.ExperienceCompany>{exp.position}</T.ExperienceCompany>
                                                 <T.Experience>
                                                 <ul>
                                                 {exp.duty.map((d,inx) =>(
                                                    <li id={inx}>{d}</li>
                                                 ))}    
                        
                                                 </ul>
                                                 </T.Experience>    
                                               </>
                                           
                                            ))}
                    </T.Content>
                </T.Row>
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;
                    <T.Header color={colorScheme.hex1}>Languages</T.Header>
                </T.Row>
                <T.Row>
                    <T.Content>
                        <T.SkillGroup>
                            {selectedLang.map((lang, index) => (
                                <div style={{ display: 'inline-flex', gap: '10px' }}>
                                    <T.Bullet />
                                    <T.SkillContent>{lang.name}</T.SkillContent>
                                </div>
                            ))}
                        </T.SkillGroup>
                    </T.Content>
                </T.Row>
                {!cv.referees_skip &&
                <>
                <T.Row>
                    <SquareBox fill={colorScheme.hex1}/>&nbsp;
                    <T.Header color={colorScheme.hex1}>References</T.Header>
                </T.Row>
                <T.Row>
                    <T.Content>
                         <T.SkillGroup>
                            {cv.referees.map((ref, index) => (
                                <div style={{ display: 'inline-flex', gap: '10px' }}>
                                    <T.Bullet />
                                    <T.SkillContent>{ref.name}<br/>{ref.email}<br/>{ref.mobile}</T.SkillContent>
                                </div>
                            ))}
                        </T.SkillGroup>        

                    </T.Content>
                </T.Row>
                </>
                }
            </T.ContentLayer>
        </T.TemplateContainer>
    )
}

export default Template9;