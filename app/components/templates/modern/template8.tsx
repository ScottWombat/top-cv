
import styles from './template8.module.css'
import { useAppSelector } from '~/store/hooks';
import { capitalize, upperCase } from '~/utils/app-utils';
import { selectedLanguages, selectedDbSkills, selectedPersonSkills, selectedProgramSkills, selectedTechnicSkills } from '~/store/cv-reducer';
import { SquareBox } from '~/components/svg/quotes';
import ImageCover from './template8.styled';
const Template8 = ({ colorScheme }) => {
    const cv = useAppSelector((state: any) => state.cv);
    const selectedPSSkills = useAppSelector(selectedPersonSkills)
    const selectedTCSkills = useAppSelector(selectedTechnicSkills);
    const selectedPMSkills = useAppSelector(selectedProgramSkills);
    const selectedDBSkills = useAppSelector(selectedDbSkills);
    const selectedLang = useAppSelector(selectedLanguages);
    const firstName = capitalize(cv.personInfo.firstName)
    const lastName = upperCase(cv.personInfo.lastName)
    const fullName = firstName + " " + lastName;
    return (
        <div className={styles.page_container}>
            <div>
                <div className={styles.page_header}>
                    <div className={styles.image_wrapper}>
                        <ImageCover fill={colorScheme.hex1} src={cv.personInfo.profileImage} />

                        <div className={styles.name}>{fullName}</div>
                        <div className={styles.title}>{cv.personInfo.position}</div>
                        <span className={styles.page_contact}>
                            <div>
                                {cv.personInfo.email}
                            </div>
                            <div className={styles.bar}>|</div>
                            <div>
                                {cv.personInfo.mobile}
                            </div>
                            <div className={styles.bar}>|</div>
                            <div>
                                {cv.personInfo.address}
                            </div>
                        </span>
                    </div>
                </div>
                <div className={styles.page_row}>
                    <span className={styles.header_wrapper}>
                        <div className={styles.resume__section_title}>
                            <SquareBox fill={colorScheme.hex1} />&nbsp;
                            Career Objectives
                        </div>
                    </span>
                    <div className="career-wrapper">
                        <ul className={styles.ul_style}>
                            {cv.career_objectives.map((objective, index) => (
                                <li>
                                    {objective}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <span className={styles.header_wrapper}>
                        <div className={styles.resume__section_title}>
                            <SquareBox fill={colorScheme.hex1} />&nbsp;
                            Professional Summary
                        </div>
                    </span>
                    <div className="career-wrapper">
                        <ul className={styles.ul_style}>
                            {cv.professional_summary.map((sum, index) => (
                                <li>
                                    {sum}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.column1}>
                            <div style={{ width: '100%' }}>
                                <div className={styles.resume__section_title}>
                                    <SquareBox fill={colorScheme.hex1} />&nbsp;&nbsp;
                                    <div className={styles.title_header}>Work Experience</div>
                                </div>
                                {cv.experiences.map((exp, index) => (
                                    <>
                                        <div className={styles.title_header}>{exp.company}&nbsp;-&nbsp;{exp.startYear}-{exp.endYear}</div>
                                        <div className={styles.title_header}>{exp.position}</div>
                                        <ul>
                                            {exp.duty.map((d, inx) => (
                                                <li id={inx}>{d}</li>
                                            ))}
                                        </ul>
                                    </>

                                ))}
                                <br />
                                <div className="break_before">
                                    <div className={styles.resume__section_title}>
                                        <SquareBox fill={colorScheme.hex1} />&nbsp;&nbsp;
                                        <div className={styles.title_header}>Languages</div>
                                    </div>
                                    <div style={{ width: '100%' }}>
                                        <ul className={styles.ul_style}>
                                            {selectedLang.map((db, inx) => (
                                                <li id={inx}>{db.name}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                                <div className="break_after">
                                    <div className={styles.resume__section_title}>
                                        <SquareBox fill={colorScheme.hex1} />&nbsp;&nbsp;
                                        <div className={styles.title_header}>Education</div>
                                    </div>
                                    <ul className={styles.ul_style}>
                                        {cv.education.map((edu, index) => (
                                            <li>{edu.qualification}<br />{edu.major}<br />{edu.startYear}-{edu.endYear}</li>
                                        ))}
                                    </ul>
                                  
                                        <div className={styles.resume__section_title}>
                                            <SquareBox fill={colorScheme.hex1} />&nbsp;&nbsp;
                                            <div className={styles.title_header}>References</div>
                                        </div>
                                        <ul className={styles.ul_style}>
                                            {cv.referees.map((ref, index) => (
                                                <li>{ref.name}<br />{ref.email}<br />{ref.mobile}</li>

                                            ))}
                                        </ul>
                                </div>
                                
                            </div>
                        </div>
                        <div className={styles.column2} >
                            <div className={styles.resume__section_title}>
                                <SquareBox fill={colorScheme.hex1} />&nbsp;&nbsp;Personal Skills
                            </div>
                            <div style={{ width: '100%' }}>
                                <ul className={styles.ul_style}>
                                    {selectedPSSkills.map((d, inx) => (
                                        <li id={inx}>{d.name}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="break_before">   
                            {  selectedTCSkills.length > 0 &&  
                            <>
                            <div className={styles.resume__section_title}>
                                <SquareBox fill={colorScheme.hex1} />&nbsp;&nbsp;Technical Skills
                            </div>
                            <div style={{ width: '100%' }}>
                                <ul className={styles.ul_style}>
                                    {selectedTCSkills.map((tc, inx) => (
                                        <li id={inx}>{tc.name}</li>
                                    ))}
                                </ul>
                            </div>
                            </>
                            }
                            </div>
                            <div className="break_after">   
                            {selectedPMSkills.length > 0 &&
                            <>
                            <div className={styles.resume__section_title}>
                                <SquareBox fill={colorScheme.hex1} />&nbsp;&nbsp;Programming Skills
                            </div>
                            <div style={{ width: '100%' }}>
                                <ul className={styles.ul_style}>
                                    {selectedPMSkills.map((pm, inx) => (
                                        <li id={inx}>{pm.name}</li>
                                    ))}
                                </ul>
                            </div>
                            </>
                            }
                            {selectedDBSkills.length > 0 &&
                            <>
                            <div className={styles.resume__section_title}>
                                <SquareBox fill={colorScheme.hex1} />&nbsp;&nbsp;Database Skills
                            </div>
                            <div style={{ width: '100%' }}>
                                <ul className={styles.ul_style}>
                                    {selectedDBSkills.map((db, inx) => (
                                        <li id={inx}>{db.name}</li>
                                    ))}
                                </ul>
                            </div>
                            </>
                            }
                            </div>
                        </div>

                    </div>

                </div>

            </div>{/*end*/}

        </div>
    )
}
export default Template8;
