//import * as A from '../app.styled';
import * as T from './classic.styled';
import * as M from './template2.styled';
//import styles from './template1.module.css';
import styles from './template2.module.css'
//import '~/app.css';
import { selectedLanguages, selectedDbSkills, selectedPersonSkills, selectedProgramSkills, selectedTechnicSkills } from '~/store/cv-reducer';
import { SquareBox, Mobile, Email, Location } from '~/components/svg/quotes';
//import * as E from '../modern/template9.styled';
import { useAppSelector } from '~/store/hooks';
import { capitalize } from '~/utils/app-utils';
const Template2 = ({ colorScheme, id }) => {
    const colors = { 5: "#44807e", 6: "#34448a", 7: "#9f62ba", 8: "#2479e5", 9: "#908264", 10: "#3d7e25", 11: "#978788" };
    const cv = useAppSelector((state: any) => state.cv);
    const firstName = capitalize(cv.personInfo.firstName)
    const lastName = capitalize(cv.personInfo.lastName)
    const selectedPSSkills = useAppSelector(selectedPersonSkills)
    const selectedTCSkills = useAppSelector(selectedTechnicSkills);
    const selectedPMSkills = useAppSelector(selectedProgramSkills);
    const selectedDBSkills = useAppSelector(selectedDbSkills);
    const selectedLang = useAppSelector(selectedLanguages);
    return (
        <T.TemplateContainer>
           
            <M.HeaderWrapper headerBGColor={colors[id]}>
             
                     <M.Image src={`/images/header/header_bg${id}.png`} />
                
            </M.HeaderWrapper>
         
            <M.ContentContainer>

                <M.Title fontColor={colorScheme.hex1}>{cv.personInfo.firstName}&nbsp;{cv.personInfo.lastName}</M.Title>
                <M.Position fontColor={'#000'}>{cv.personInfo.position}</M.Position>
                <M.AddressBar fontColor={'#635e5e'}>
                    <T.Bar><Email/></T.Bar>
                    <T.Bar>&nbsp;{cv.personInfo.email}</T.Bar>
                    <T.Bar><Mobile/></T.Bar>
                    <M.Mobile>{cv.personInfo.mobile}</M.Mobile>
                    <T.Bar><Location/></T.Bar>
                    <M.Address>{cv.personInfo.address}</M.Address>
                </M.AddressBar>

                <M.ContentRow margintop='0px'>
                    <M.Subject>
                        <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                        <M.SubjectName fontColor={colorScheme.hex2}>Career Objectives</M.SubjectName>
                    </M.Subject>
                </M.ContentRow>
                <M.ContentRow1>
                    <ul>
                        {cv.career_objectives.map((career) =>
                            <li>{career}</li>

                        )}
                    </ul>
                </M.ContentRow1>

                <M.ContentRow margintop='10px'>
                    <M.Subject>
                        <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                        <M.SubjectName fontColor={colorScheme.hex2}>Professional Summary</M.SubjectName>
                    </M.Subject>
                </M.ContentRow>
                <M.ContentRow1>
                    <ul>
                        {cv.professional_summary.map((summary, index) => (
                            <li>
                                {summary}
                            </li>
                        ))}
                    </ul>
                </M.ContentRow1>
                <M.ContentRow margintop='10px'>
                    <M.Subject>
                        <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                        <M.SubjectName fontColor={colorScheme.hex2}>Personal Skills</M.SubjectName>
                    </M.Subject>
                </M.ContentRow>
                <M.ContentRow>
                    <M.SkillGroup>
                        {selectedPSSkills.map((per, index) => (
                            <div className={styles.inLine}>
                                <M.Bullet color={'#000'} />
                                <M.SkillContent>{per.name}</M.SkillContent>
                            </div>
                        ))}
                    </M.SkillGroup>
                </M.ContentRow>
                {selectedTCSkills.length > 0 &&
                    <>
                        <M.ContentRow>
                            <M.Subject>
                                <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                                <M.SubjectName fontColor={colorScheme.hex2}>Technical Skills</M.SubjectName>
                            </M.Subject>
                        </M.ContentRow>
                        <M.ContentRow>
                            <M.SkillGroup>
                                {selectedTCSkills.map((per, index) => (
                                    <div className={styles.inLine}>
                                        <M.Bullet color={'#000'} />
                                        <M.SkillContent>{per.name}</M.SkillContent>
                                    </div>
                                ))}
                            </M.SkillGroup>
                        </M.ContentRow>
                    </>
                }
                {selectedPMSkills.length > 0 &&
                    <>
                        <M.ContentRow>
                            <M.Subject>
                                <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                                <M.SubjectName fontColor={colorScheme.hex2}>Programming Skills</M.SubjectName>
                            </M.Subject>
                        </M.ContentRow>
                        <M.ContentRow>
                            <M.SkillGroup>
                                {selectedPMSkills.map((per, index) => (
                                    <div className={styles.inLine}>
                                        <M.Bullet color={'#000'} />
                                        <M.SkillContent>{per.name}</M.SkillContent>
                                    </div>
                                ))}
                            </M.SkillGroup>
                        </M.ContentRow>
                    </>
                }
                {selectedDBSkills.length > 0 &&
                    <>
                        <M.ContentRow>
                            <M.Subject>
                                <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                                <M.SubjectName fontColor={colorScheme.hex2}>Database Skills</M.SubjectName>
                            </M.Subject>
                        </M.ContentRow>
                        <M.ContentRow>
                            <M.SkillGroup>
                                {selectedDBSkills.map((per, index) => (
                                    <div className={styles.inLine}>
                                        <M.Bullet color={'#000'} />
                                        <M.SkillContent>{per.name}</M.SkillContent>
                                    </div>
                                ))}
                            </M.SkillGroup>
                        </M.ContentRow>
                    </>
                }
                 <T.PrintPageBreak>&nbsp;</T.PrintPageBreak>
                <M.ContentRow>
                    <M.Subject>
                        <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                        <M.SubjectName fontColor={colorScheme.hex2}>Work Experience</M.SubjectName>
                    </M.Subject>
                </M.ContentRow>
                <M.ContentRow1>
                    {cv.experiences.map((exp, index) => (
                        <>
                            <M.ExperiencTitleWrapper>
                                <M.Company>{exp.company}</M.Company>
                                <M.StartEndYear>{exp.startYear}-{exp.endYear}</M.StartEndYear>
                            </M.ExperiencTitleWrapper>
                            <M.ExperienceCompany>{exp.position}</M.ExperienceCompany>
                            <M.Experience>
                                <ul>
                                    {exp.duty.map((d, inx) => (
                                        <li id={inx}>{d}</li>
                                    ))}

                                </ul>
                            </M.Experience>
                        </>

                    ))}
                </M.ContentRow1>
                <M.ContentRow margintop={'10px'}>
                    <M.Subject>
                        <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                        <M.SubjectName fontColor={colorScheme.hex2}>Education</M.SubjectName>
                    </M.Subject>
                </M.ContentRow>
                <M.ContentRow>
                    <M.SkillGroup>
                        <M.SkillGroup>
                            {cv.education.map((edu, index) => (
                                <div className={styles.inLine}>
                                    <M.Bullet color={'#000'} />
                                    <M.SkillContent width={'320px'}>{edu.qualification}<br />{edu.major}<br />{edu.startYear}-{edu.endYear}</M.SkillContent>
                                </div>
                            ))}
                        </M.SkillGroup>
                    </M.SkillGroup>
                </M.ContentRow>
                <M.ContentRow margintop={'10px'}>
                    <M.Subject>
                        <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                        <M.SubjectName fontColor={colorScheme.hex2}>Languages</M.SubjectName>
                    </M.Subject>
                </M.ContentRow>
                <M.ContentRow>
                    <M.SkillGroup>

                        {cv.lang.map((lan, index) => (
                            <>
                                {lan.checked &&
                                    <div className={styles.inLine}>
                                        <M.Bullet color={'#000'} />
                                        <M.SkillContent>{lan.name}</M.SkillContent>
                                    </div>
                                }
                            </>
                        ))}
                        {/*
                        {cv.lang.map((lang, index) => (
                              <>
                                {lang.checked &&
                               <div style={{ display: 'inline-flex', gap: '10px' }}>
                                <E.Bullet color={colorScheme.hex2}/>
                                <E.SkillContent>{lang}</E.SkillContent>
                            </div>
                        }</>
                        ))}
                        */}
                    </M.SkillGroup>
                </M.ContentRow>
                <M.ContentRow>
                    <M.Subject>
                        <M.SquareBoxAlign><SquareBox fill={colorScheme.hex1} /></M.SquareBoxAlign>
                        <M.SubjectName fontColor={colorScheme.hex2}>References</M.SubjectName>
                    </M.Subject>
                </M.ContentRow>
                <M.ContentRow>
                    <M.SkillGroup>
                                                {cv.referees.map((ref, index) => (
                                                    <div className={styles.inLine}>
                                                        <M.Bullet color={'#000'}/>
                                                        <M.SkillContent>{ref.name}<br />{ref.email}<br />{ref.mobile}</M.SkillContent>
                                                    </div>
                                                ))}
                    </M.SkillGroup>

                </M.ContentRow>
            </M.ContentContainer>

        </T.TemplateContainer>
    )
}
export default Template2;