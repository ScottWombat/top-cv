import { useState, useMemo } from 'react';
import { lazy, useEffect } from 'react';
import { capitalize } from '~/utils/app-utils';
import { selectedLanguages, selectedDbSkills, selectedPersonSkills, selectedProgramSkills, selectedTechnicSkills } from '~/store/cv-reducer';
//import main from './main.module.css'
import styles from './template1.module.css';
import { LineBreak1, LineBreak2, LineBreak3, LineBreak4 } from '~/components/svg/line-break';

import { useAppSelector } from '~/store/hooks';

import * as T from './classic.styled';

const Template1 = ({ colorScheme, id }) => {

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

    return (
        <T.TemplateContainer>
            <div className={styles.wrapper}>
                <div className={styles.row}><p> {firstName} {lastName}</p></div>
                <div className={styles.center}>
                    {id == 1 && <LineBreak1 fillColor={colorScheme.hex1} />}
                    {id == 2 && <LineBreak2 fillColor={colorScheme.hex1} />}
                    {id == 3 && <LineBreak3 fillColor={colorScheme.hex1} />}
                    {id == 4 && <LineBreak4 fillColor={colorScheme.hex1} />}
                </div>
                <div className={styles.row}><div className={styles.address}>{email} | {mobile} | {address}</div>
                </div>

                <div className={styles.row}>
                    <div className={styles.title}>{position}</div>
                </div>
                <div className={styles.next_row} style={{ color: colorScheme.hex1 }}>
                    Career Objectives
                </div>
                <div className={styles.content}>
                    <ul>
                        {cv.career_objectives.map((career) =>
                            <li>{career}</li>

                        )}
                    </ul>
                </div>
                <div className={styles.next_row} style={{ color: colorScheme.hex1 }}>Professional Summary</div>
                <div className={styles.content}>
                    <ul>
                        {cv.professional_summary.map((ps) =>
                            <li>{ps}</li>
                        )}
                    </ul>
                </div>
                <div className={styles.next_row} style={{ color: colorScheme.hex1 }}>Personal Skills</div>
                <div className={styles.content}>
                    <div className={styles.list_wrapper}>
                        {selectedPSSkills.map((pe) =>
                            <div className={styles.list_item}><div className={styles.bullet} />&nbsp;{pe.name}</div>
                        )}
                    </div>
                </div>
                {selectedTCSkills.length > 0 &&
                    <>
                        <div className={styles.next_row} style={{ color: colorScheme.hex1 }}>Technical Skills</div>
                        <div className={styles.content}>
                            <div className={styles.list_wrapper}>
                                {selectedTCSkills.map((ts) =>
                                    <div className={styles.list_item}><div className={styles.bullet} />&nbsp;{ts.name}</div>
                                )}
                            </div>
                        </div>
                    </>
                }
                {selectedPMSkills.length > 0 &&
                    <>
                        <div className={styles.next_row} style={{ color: colorScheme.hex1 }}>Programming Skills</div>
                        <div className={styles.content}>
                            <div className={styles.list_wrapper}>
                                {selectedPMSkills.map((ps) =>
                                    <div className={styles.list_item}><div className={styles.bullet} />&nbsp;{ps.name}</div>
                                )}
                            </div>
                        </div>
                    </>
                }
                {selectedDBSkills.length > 0 &&
                    <>
                        <div className={styles.next_row} style={{ color: colorScheme.hex1 }}>Database Skills</div>
                        <div className={styles.content}>
                            <div className={styles.list_wrapper}>
                                {selectedDBSkills.map((ds) =>
                                    <div className={styles.list_item}><div className={styles.bullet} />&nbsp;{ds.name}</div>
                                )}
                            </div>
                        </div>
                    </>
                }
               
                <T.PrintPageBreak>
                <div className={styles.next_row} style={{color:colorScheme.hex1}}>Work Experience</div>
                <div className={styles.content}>
                      {cv.experiences.map((exp,ind) =>
                           <>
                            <div className={`${styles.left} ${styles.clear}`}><b>{exp.company}</b></div>
                            <div className={styles.right}>{exp.location}</div>
                            <div className={`${styles.left} ${styles.clear}`}>{exp.position}</div>
                            <div className={styles.right}>{exp.startYear} - {exp.endYear}</div>
                             <ul style={{ marginLeft: '15px' }}>
                             {exp.duty.map((du) =>   
                                <li>{du}</li>
                             )}
                            </ul>
                             
                           </>
                       )}
                </div>
                 <div className={styles.next_row} style={{ color: colorScheme.hex1 }}>Languages</div>
                <div className={styles.content}>
                    <div className={styles.list_wrapper}>
                        {selectedLang.map((la, index) => (
                            <>
                                {la.checked &&
                                    <div className={styles.list_item}>
                                        <div className={styles.bullet} />&nbsp;{la.name}
                                    </div>

                                }
                            </>
                        ))}
                    </div>
                </div>
                <div className={styles.next_row} style={{ color: colorScheme.hex1 }}>Education</div>
                <div className={styles.content}>
                    <ul style={{ marginLeft: '15px' }}>
                        {cv.education.map((edu) =>
                            <>
                                <li className={styles.li_wrapper}><b>{edu.startYear}-{edu.endYear}</b>-{edu.qualification}&nbsp;&nbsp;&nbsp;{edu.major}&nbsp;&nbsp;&nbsp;{edu.institution}</li>
                            </>
                        )}
                    </ul>
                </div>
                 {!cv.referees_skip &&
                <>
                <div className={styles.next_row} style={{color:colorScheme.hex1}}>References</div>
                <div className={styles.content}>
                    {cv.referees.map((ref) =>
                   <div className={`${styles.left} ${styles.clear}`}>
                   <b>{ref.name}</b><br/>{ref.email}<br/>{ref.mobile}
                    </div>
                    )}
                </div>
                </>
                }
                </T.PrintPageBreak>
              
            </div>

        </T.TemplateContainer>
    )
}

export default Template1;
