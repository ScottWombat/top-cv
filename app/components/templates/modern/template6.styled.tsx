import styled, { keyframes } from 'styled-components';
import MainProps from '../styled-props';

interface T6Props {
    bgColor: string;
}
export const ResumeContainer = styled.div<MainProps>`
  position:relative;
  margin: 0;
  padding:0px;
  width: 810px;
  height: 200vh;
  background-color: #fff;
  box-shadow: rgba(17, 17, 26, 0.1) 0px 4px 16px, rgba(17, 17, 26, 0.1) 0px 8px 24px, rgba(17, 17, 26, 0.1) 0px 16px 56px;
  display: flex;
  font-family: ${(m:MainProps) => m.fontFamily || 'Raleway'};
`;
export const Left = styled.div<MainProps>`
  margin-top:25px;
  width: 460px;
  background: ${(m:MainProps) => m.bgColor || '#fff'};
`;
export const Right = styled.div<T6Props>`
  width: 350px;
  background:${(m:T6Props) => m.bgColor || '#fff'};
`;

export const ImageWrapper = styled.div`
  display: flex;
  justify-content: center; /* Centers items horizontally (main axis) */
  align-items: center;   
  margin-top:25px;
`
export const Image = styled.img<MainProps>`
 width:150px;
  height:150px;
  border: 2px solid ${(m: MainProps) => m.fontColor};
  //border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  //border-radius: 63% 37% 25% 75% / 71% 30% 70% 29%;
  //  border-radius: 57% 43% 40% 60% / 71% 48% 52% 29%;
  border-radius: 50%;
  //border-radius: 40% 40% 30% 30% / 60% 60% 40% 40%;
  //border: 4px solid ${(m: MainProps) => m.fontColor};
  box-shadow: 
    0 0 0 0px #ffffff, 
    0 0 0 6px rgba(204,204,204,0.3);
`
export const Name = styled.div`
  text-align:center;
  font-family:'Neuropol';
  font-size:1em;
  letter-spacing:1px;
  margin-top:20px;
`;
export const Position = styled.div`
  text-align:center;
  font-family:'Unbounded';
  font-size:0.8em;
  letter-spacing:1px;
  margin-top:0px;
`;

export const RowRightHeader = styled.div<MainProps>`
  margin-left: 15px;
  //text-align:left;
  font-size:1rem;
  line-height:1;
  margin-top:15px;
  //border-bottom: 1px solid ${(m:MainProps) => m.borderColor || '#ff0000'};
  color: ${(m:MainProps) => m.bgColor || '#000'};
  display:flex;
  //width:200px;
  justify-content: left;

`;
export const RowLeftHeader = styled.div<MainProps>`
  margin-left: 50px;
  margin-right:50px;
  text-align:left;
  font-size:1rem;
  line-height:1;
  margin-top:15px;
  border-bottom: 1px solid ${(m:MainProps) => m.borderColor || '#ff0000'};
  color: ${(m:MainProps) => m.bgColor || '#000'};
  display:flex;
 
`;
export const SquareIcon = styled.div<MainProps>`
  display: inline-block;
  width: 15px;
  height: 15px;
  //border: 3px solid rgba(37, 150, 190,0.5);/* Green */
  border: 2px solid ${(m: MainProps) => m.fontColor};
  //border-radius: 4rem 4rem 0 4rem;
  //border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
   border-radius: 50% 0% 50% 50%;
  transform: rotate(-45deg);
  opacity:0.6;
  vertical-align: middle;
  margin-right: 5px;
  margin-left:2px;
  margin-bottom:2px;
 // transform: skew(-8deg, -4deg);
  //transform: skewX(-18deg)
`;
export const SquareIcon1 = styled.div<MainProps>`
  display: inline-block;
  width: 15px;
  height: 15px;
  //border: 3px solid rgba(37, 150, 190,0.5);/* Green */
  border: 4px solid ${(m: MainProps) => m.fontColor};
  border-radius: 4rem 4rem 0 4rem;
  
  opacity:0.6;
  vertical-align: middle;
  margin-right: 5px;
  margin-left:2px;
  margin-bottom:2px;
  //transform: skewX(-20deg); 
  
`;
export const Bullet = styled.div<MainProps>`
  width: 5px;
  height: 5px;
  background-color:#000;
  border-radius: 50%;
  border: 2px solid ${(m: MainProps) => m.fontColor};
  margin-top:5px;
  opacity:0.5;
`
export const RightRow = styled.div<MainProps>`
   display: flex;
   width:100%;
`;
export const Header  = styled.div<MainProps>`
  //font-family:'QuickSilver';
   font-family:'Neuropol';
  font-size:1rem;
  letter-spacing:2px;
  color:${(m: MainProps) => m.fontColor || '#000'};
  margin-top:5px;
`;
export const ULWrapper = styled.div`
  color:#000;
  margin-left:35px;
`
export const SkillUL = styled.ul`
  display: flex;
  flex-wrap: wrap; 
`;

export const SkillLI = styled.li`
  width:50%;
`;

export const UL = styled.ul`
  margin: 15px 0 0 35px;
  padding: 0;
  //justify-content: space-between;
  display:flex;
  flex-direction: column;
  width:90%;
  //text-align:center;
  
`;
export const LI = styled.li`
  width:85%;
  text-align: justify;
  margin-top:0;
`
export const SubULWrapper = styled.div`
  margin-left:15px;
`

export const Bold = styled.div`
  font-weight:bold;
`
export const RightUL  = styled.ul`
 margin-left:50px;
  
`