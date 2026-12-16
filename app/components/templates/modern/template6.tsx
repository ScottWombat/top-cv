//import { FourSquare } from '~/components/svg/foursquare';
import { useState } from 'react';
import * as T from './template6.styled';
import { useAppSelector } from '~/store/hooks';
import { FourSquare } from '~/components/svg/foursquare';
import { capitalize, upperCase } from '~//utils/app-utils';
import { selectedLanguages, selectedDbSkills, selectedPersonSkills, selectedProgramSkills, selectedTechnicSkills, selectCareerObjectives, selectProfessionalSummary } from '~/store/cv-reducer';

import { EditBox } from '~/components/svg/edit-box';
import { CheckBox } from '~/components/svg/check-box';

const Template6 = ({ colorScheme }) => {
    const cv = useAppSelector((state: any) => state.cv);

    const selectedPSSkills = useAppSelector(selectedPersonSkills)
    const selectedTCSkills = useAppSelector(selectedTechnicSkills);
    const selectedPMSkills = useAppSelector(selectedProgramSkills);
    const selectedDBSkills = useAppSelector(selectedDbSkills);
    const selectedLang = useAppSelector(selectedLanguages);
    const selectedObjectives = useAppSelector(selectCareerObjectives);
    const selectedSummary = useAppSelector(selectProfessionalSummary);
    const lastName = upperCase(cv.personInfo.lastName)
    const firstName = capitalize(cv.personInfo.firstName)
    const combinedName = firstName + " " + lastName
    const [fullName, setFullName] = useState(combinedName)
    return (
        <T.ResumeContainer>
            <T.Left bgColor={'#fff'}>
                {/*
                <T.ImageWrapper>
                  <T.ImageEdge>
                    <T.Image src='/images/male1.png'/>
                  </T.ImageEdge>
                </T.ImageWrapper>
                */}

                <T.RowLeftHeader borderColor={colorScheme.hex5}>
                    <FourSquare fill={colorScheme.hex1} />&nbsp;<T.Header fontColor={colorScheme.hex1}>Career Objectives</T.Header>
                </T.RowLeftHeader>
                <T.ULWrapper>
                    <ul>
                        {selectedObjectives.map((care, index) =>
                            <li>{care}</li>
                        )}
                    </ul>
                </T.ULWrapper>

                <T.RowLeftHeader borderColor={colorScheme.hex5}>
                    <FourSquare fill={colorScheme.hex1} />&nbsp;<T.Header fontColor={colorScheme.hex1}>Professional Summary</T.Header>
                </T.RowLeftHeader>
                <T.ULWrapper>
                    <ul>
                        {selectedSummary.map((summary, index) =>
                            <li>{summary}</li>
                        )}
                    </ul>
                </T.ULWrapper>

                <T.RowLeftHeader borderColor={colorScheme.hex5}>
                    <FourSquare fill={colorScheme.hex1} />&nbsp;<T.Header fontColor={colorScheme.hex1}>Personal Skills</T.Header>
                </T.RowLeftHeader>

                <T.ULWrapper>
                    <T.SkillUL>
                        {selectedPSSkills.map((ps, index) =>
                            <T.SkillLI>{ps.name}</T.SkillLI>
                        )}
                    </T.SkillUL>
                </T.ULWrapper>
                {selectedTCSkills.length > 0 &&
                    <>
                        <T.RowLeftHeader borderColor={colorScheme.hex5}>
                            <FourSquare fill={colorScheme.hex1} />&nbsp;<T.Header fontColor={colorScheme.hex1}>Technical Skills</T.Header>
                        </T.RowLeftHeader>
                        <T.ULWrapper>
                            <T.SkillUL>
                                {selectedTCSkills.map((tc, index) =>
                                    <T.SkillLI>{tc.name}</T.SkillLI>
                                )}
                            </T.SkillUL>
                        </T.ULWrapper>
                    </>
                }

                {selectedPMSkills.length > 0 &&
                    <>
                        <T.RowLeftHeader borderColor={colorScheme.hex5}>
                            <FourSquare fontColor={colorScheme.hex1} />&nbsp;<T.Header fontColor={colorScheme.hex1}>Programming Skills</T.Header>
                        </T.RowLeftHeader>
                        <T.ULWrapper>
                            <T.SkillUL>
                                {selectedPMSkills.map((pm, index) =>
                                    <T.SkillLI>{pm.name}</T.SkillLI>
                                )}
                            </T.SkillUL>
                        </T.ULWrapper>
                    </>
                }

                {selectedDBSkills.length > 0 &&
                    <>
                        <T.RowLeftHeader borderColor={colorScheme.hex5}>
                            <FourSquare fontColor={colorScheme.hex4} />&nbsp;<T.Header fontColor={colorScheme.hex1}>Database Skills</T.Header>
                        </T.RowLeftHeader >

                        <T.ULWrapper>
                            <T.SkillUL>
                                {selectedDBSkills.map((db, index) =>
                                    <T.SkillLI>{db.name}</T.SkillLI>
                                )}
                            </T.SkillUL>
                        </T.ULWrapper>
                    </>
                }

                <div className="break_before">
                    <T.RowLeftHeader borderColor={colorScheme.hex5}>
                        <FourSquare fontColor={colorScheme.hex4} />&nbsp;<T.Header fontColor={colorScheme.hex1}>Work Experience</T.Header>
                    </T.RowLeftHeader>
                    <T.ULWrapper>
                    <T.UL>
                        {cv.experiences.map((exp, index) => (
                       
                        <li>{exp.company}
                        <br/>
                        {exp.position}
                        <br/>
                        <>
                            <ul>
                                        {exp.duty.map((d, inx) => (
                                            <li id={inx}>{d}</li>
                                     ))}
                            </ul>
                        </>
                        </li>
                        ))}
                    </T.UL>
                    </T.ULWrapper>
                </div>
            </T.Left>
            <T.Right bgColor={colorScheme.hex5}>
                <T.ImageWrapper>
                    <T.Image src={cv.personInfo.profileImage} fontColor={colorScheme.hex2} />
                </T.ImageWrapper>
                <T.Name>{firstName}&nbsp;{lastName}</T.Name>
                <T.Position>{cv.personInfo.position}</T.Position>
                <T.RowRightHeader>
                    <FourSquare fill={colorScheme.hex1} />&nbsp;<T.Header fontColor={colorScheme.hex1}>CONTACT</T.Header>
                </T.RowRightHeader>
                <T.UL>
                    <li>{cv.personInfo.email}</li>
                    <li>{cv.personInfo.mobile}</li>
                    <li>{cv.personInfo.address}</li>
                </T.UL>
                <T.RowRightHeader borderColor={colorScheme.hex1}>
                    {/*<T.SquareIcon fontColor={colorScheme.hex1}/>*/}<FourSquare fill={colorScheme.hex1} />&nbsp;<T.Header fontColor={colorScheme.hex1}>Education</T.Header>
                </T.RowRightHeader>
                <T.UL>
                    {cv.education.map((edu, index) => (
                    <li>{edu.qualification}<br />{edu.major}<br />{edu.startYear}-{edu.endYear}</li>
                    ))}

                </T.UL>
                <T.RowRightHeader borderColor={colorScheme.hex1}>
                    <FourSquare fill={colorScheme.hex1} />&nbsp;<T.Header fontColor={colorScheme.hex1}>Languages</T.Header>
                </T.RowRightHeader>
                <T.SkillUL>
                    {selectedLang.map((lang, ref) => (
                        <T.SkillLI>{lang.name}</T.SkillLI>
                    ))}
                </T.SkillUL>
                {!cv.referees_skip &&
                <>
                <T.RowRightHeader borderColor={colorScheme.hex1}>
                    <FourSquare fill={colorScheme.hex1} />&nbsp;<T.Header fontColor={colorScheme.hex1}>References</T.Header>
                </T.RowRightHeader>
                <T.UL>
                     {cv.referees.map((ref, index) => (
                        <li>{ref.name}<br />{ref.email}<br />{ref.mobile}</li>
                     ))}
                </T.UL>
                </>
            }
            </T.Right>

        </T.ResumeContainer>
    )
}
export default Template6;