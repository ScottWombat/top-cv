//import { TemplateContainer, BackgroundLayer, ContentLayer, Empty } from '~/components/templates/app.styled';
import * as T from './abstract.styled';
import { Paragraph1,Paragraph, ExperiencTitleWrapper, ExperienceCompany, Experience, Row, Content, Header } from '../modern/template9.styled';
import { useState, useEffect } from 'react';
import { SkillGroup, Bullet, SkillContent } from '../modern/template9.styled';
import { useAppSelector } from '~/store/hooks';
import { selectedLanguages,selectedDbSkills, selectedPersonSkills,selectedProgramSkills,selectedTechnicSkills } from '~/store/cv-reducer';
//import { colorSchemeSlice } from '~/store/color-scheme-reducer';
import * as M from './template1.styled';
import { OpenQuote,CloseQuote} from '~/components/svg/quotes'

const Template1 = ({ colorScheme, bgImage, id, imageStyle}) => {
    const cv = useAppSelector((state: any) => state.cv);
    
    const selectedPSSkills = useAppSelector(selectedPersonSkills)
    const selectedTCSkills = useAppSelector(selectedTechnicSkills);
    const selectedPMSkills = useAppSelector(selectedProgramSkills);
    const selectedDBSkills = useAppSelector(selectedDbSkills);
    const selectedLang = useAppSelector(selectedLanguages);
    
    const [image, setImage] = useState(null);
    
    useEffect(() => {
        let temp = `/images/abstract/${bgImage}.png`;
        setImage(temp)
    }, [])
    return (
        <M.Main>
            <M.BackgroundLayer textAlign={imageStyle}>
                <img src={image} />
            </M.BackgroundLayer>
            <M.ContentLayer>
                <M.Name fontColor={colorScheme.hex1}>{cv.personInfo.firstName === null ? '[Your first name]':cv.personInfo.firstName}</M.Name>
                <M.LastName>{cv.personInfo.lastName === null ? '[Your last name]' : cv.personInfo.lastName}</M.LastName>
                <M.Position>{cv.personInfo.position === null ? '[Your position]':cv.personInfo.position}</M.Position>
                <M.Address>
                    <M.Tag imageStyle={imageStyle}>email:&nbsp;{cv.personInfo.email}</M.Tag><M.Tag imageStyle={imageStyle}>mobile:&nbsp;{cv.personInfo.mobile}</M.Tag><M.Tag imageStyle={imageStyle}>location:&nbsp;{cv.personInfo.address}</M.Tag>
                </M.Address>
                <M.Objectives>
                    {cv.career_objectives.map((objective, index) => (
                        <>
                            <M.Paragraph1>
                                <OpenQuote/><i>{objective}</i><CloseQuote/>
                            </M.Paragraph1>
                            <M.Empty height='5px' />
                        </>
                    ))}
                </M.Objectives>
                <M.Empty height="15px" />
                <Row>
                    <Header fontFamily='Neuropol' color={colorScheme.hex1} fontSize='0.8em'>
                        <T.SquareWrapper>
                            <T.TinySquare fontcolor={colorScheme.hex1} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                        </T.SquareWrapper>&nbsp;Prefessional Summary
                    </Header>
                </Row>
                <Row>
                    <Content>
                        {cv.professional_summary.map((prof, index) => (
                            <Paragraph>
                                {prof}
                            </Paragraph>
                        ))}
                    </Content>
                </Row>
                <M.Empty height="15px" />
                <Row>
                    <Header fontFamily='Neuropol' color={colorScheme.hex1} fontSize='0.8em'>
                        <T.SquareWrapper>
                            <T.TinySquare fontcolor={colorScheme.hex1} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                        </T.SquareWrapper>&nbsp;Personal Skills
                    </Header>
                </Row>
                
                <Row>
                    <Content>
                        <SkillGroup>
                            { selectedPSSkills.map((ps,index)=>(
                                <M.InlineFlex>
                                    <M.Bullet bgColor={'#000'}/>
                                    <SkillContent>{ps.name}</SkillContent>
                                </M.InlineFlex>
                            ))}
                            
                        </SkillGroup>
                    </Content>
                </Row>
                
                {selectedTCSkills.length > 0 &&
                <>
                <Row>
                    <Header fontFamily='Neuropol' color={colorScheme.hex1} fontSize='0.8em'>
                        <T.SquareWrapper>
                            <T.TinySquare fontcolor={colorScheme.hex1} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                        </T.SquareWrapper>&nbsp;Technical Skills
                    </Header>
                </Row>
                <Row>
                    <Content>
                        <SkillGroup>
                            {selectedTCSkills.map((ts, index) => (
                                <M.InlineFlex>
                                    <M.Bullet bgColor={'#000'}/>
                                    <SkillContent>{ts.name}</SkillContent>
                                </M.InlineFlex>
                            ))}
                        </SkillGroup>
                    </Content>
                </Row>
                </>
                }  
                
                {selectedPMSkills.length > 0 &&
                <>
                <Row>
                    <Header fontFamily='Neuropol' color={colorScheme.hex1} fontSize='0.8em'>
                        <T.SquareWrapper>
                            <T.TinySquare fontcolor={colorScheme.hex1} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                        </T.SquareWrapper>&nbsp;Programming Skills
                    </Header>
                </Row>
                <Row>
                    <Content>
                        <SkillGroup>
                            {selectedPMSkills.map((pm, index) => (
                                <M.InlineFlex>
                                    <M.Bullet bgColor={'#000'}/>
                                    <SkillContent>{pm.name}</SkillContent>
                                </M.InlineFlex>
                            ))}
                        </SkillGroup>
                    </Content>
                </Row>
                </>
                }
               
                {selectedDBSkills.length > 0 &&
                <>
                <Row>
                    <Header fontFamily='Neuropol' color={colorScheme.hex1} fontSize='0.8em'>
                        <T.SquareWrapper>
                            <T.TinySquare fontcolor={colorScheme.hex1} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                        </T.SquareWrapper>&nbsp;Database Skills
                    </Header>
                </Row>
                <Row>
                    <Content>
                        <SkillGroup>
                            {selectedDBSkills.map((db, index) => (
                                <M.InlineFlex>
                                    <M.Bullet bgColor={'#000'}/>
                                    <SkillContent>{db.name}</SkillContent>
                                </M.InlineFlex>
                            ))}
                        </SkillGroup>
                    </Content>
                </Row>
                </>
                }
                
                <Row>
                    <Header fontFamily='Neuropol' color={colorScheme.hex1} fontSize='0.8em'>
                        <T.SquareWrapper>
                            <T.TinySquare fontcolor={colorScheme.hex1} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                        </T.SquareWrapper>&nbsp;Education
                    </Header>
                </Row>
                <Row>
                    <Content>

                        <SkillGroup>
                            {cv.education.map((edu, index) => (
                                <M.InlineFlex>
                                    <M.Bullet bgColor={'#000'}/>
                                    <SkillContent width={'320px'}>{edu.qualification}<br />{edu.major}<br />{edu.startYear}-{edu.endYear}</SkillContent>
                                </M.InlineFlex>
                            ))}
                        </SkillGroup>
                    </Content>
                </Row>
               {cv.education.length > 0 && <M.Empty height='25px'/>}
                <Row>
                    <Header fontFamily='Neuropol' color={colorScheme.hex1} fontSize='0.8em'>
                        <T.SquareWrapper>
                            <T.TinySquare fontcolor={colorScheme.hex1} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                        </T.SquareWrapper>&nbsp;Languages
                    </Header>
                </Row>
                <Row>
                    <Content>
                        <SkillGroup>
                            {selectedLang.map((lang, index) => (
                                <>
                                {lang.checked &&
                                <M.InlineFlex>
                                    <M.Bullet bgColor={'#000'}/>
                                    <SkillContent>{lang.name}</SkillContent>
                                </M.InlineFlex>
                                }
                                </>
                            ))}
                        </SkillGroup>
                    </Content>
                </Row>
                 <div className="break_before">
                <Row>
                    <Header fontFamily='Neuropol' color={colorScheme.hex1} fontSize='0.8em'>
                        <T.SquareWrapper>
                            <T.TinySquare fontcolor={colorScheme.hex1} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                            <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                        </T.SquareWrapper>&nbsp;Work Experience
                    </Header>
                </Row>
                <M.Empty height='10px'/>
               
                <Row>
                    <Content>
                        {cv.experiences.map((exp, index) => (
                                                                       <>
                                                                        <ExperiencTitleWrapper>
                                                                        <div style={{ width: '50%',fontWeight:'bold' }}>{exp.company}</div>
                                                                        <div style={{ width: '50%', fontWeight:'bold',textAlign: 'right' }}>{exp.startYear}-{exp.endYear}</div>
                                                                         </ExperiencTitleWrapper>
                                                                         <ExperienceCompany>{exp.position}</ExperienceCompany>
                                                                         <Experience>
                                                                         <ul>
                                                                         {exp.duty.map((d,inx) =>(
                                                                            <li id={inx}>{d}</li>
                                                                         ))}    
                                                
                                                                         </ul>
                                                                         </Experience>    
                                                                      
                                                                       
                                                                       
                                                                       </>
                                                                   
                                                                    ))}
                    </Content>
                </Row>
                </div>
                {!cv.referees_skip &&
                    <>
                        <M.Empty height='10px'/>
                        <Row>
                            <Header fontFamily='Neuropol' color={colorScheme.hex1} fontSize='0.8em'>
                                <T.SquareWrapper>
                                    <T.TinySquare fontcolor={colorScheme.hex1} />
                                    <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                                    <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                                    <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                                    <T.TinySquare fontcolor={colorScheme.hex1} /><T.TinySquare fontcolor={colorScheme.hex5} />
                                </T.SquareWrapper>&nbsp;References
                            </Header>
                        </Row>
                        <Row>
                            <Content>
                                <SkillGroup>
                                    {cv.referees.map((ref, index) => (
                                        <M.InlineFlex>
                                             <M.Bullet bgColor={'#000'}/>
                                            <SkillContent>{ref.name}<br />{ref.email}<br />{ref.mobile}</SkillContent>
                                        </M.InlineFlex>
                                    ))}
                                </SkillGroup>
                            </Content>
                        </Row>
                    </>
                   
                }
                
            </M.ContentLayer>
        </M.Main>
    )
}

export default Template1;