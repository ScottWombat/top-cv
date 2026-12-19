import styled, { keyframes } from 'styled-components';
import MainProps from '../styled-props'


export const CT3Main = styled.div<MainProps>`
  position:absolute;
  margin: 0px;
  padding:0px;
  width: 794px;
  height: 2246px;
  display: flex;
  flex-direction: column;
  box-shadow:rgba(17, 17, 26, 0.1) 0px 4px 16px, rgba(17, 17, 26, 0.1) 0px 8px 24px, rgba(17, 17, 26, 0.1) 0px 16px 56px;
  font-family: ${(m:MainProps) => m.fontFamily || 'Raleway'};
  background-image: linear-gradient(90deg, #fff 50%, ${(m:MainProps) => m.bgColor} 50%);
  
  @media print{
    height: 200vh;
    width:100%;
  }
  
`;
export const PrintPageBreak = styled.div`
  @media print {
    break-before: page;
    page-break-before: always;
    display: block;
    height: 0;
    margin-top:50px;
  }
`;

export const Gap = styled.div`
    height:10px;
`
export const Bar = styled.div<MainProps>`
  margin-left:5px;
  margin-right:5px;
  color: ${(m:MainProps)=> m.fontColor || '#000'}
`;
export const Container = styled.div<MainProps>`
    display:flex;
    flex-direction: column;
    margin:50px;
`;
export const BGImage = styled.div`
    display:flex;
    justify-content:center;
   
`;

export const FullName = styled.div<MainProps>`
  text-align:center;
  font-family:'Unbounded';
  font-size:1.4rem;
  color:${(m: MainProps) => m.fontColor};
`;

export const Info = styled.div<MainProps>`
    display:flex;
    justify-content:center;
    font-size:0.8em;
`;

export const Email = styled.div`
    margin-top:4px;
`;
export const Mobile = styled.div`
    margin-top:4px;
`;
export const Location = styled.div`
    margin-top:4px;
`;
export const Position = styled.div`
    margin-top:10px;
    display:flex;
    justify-content:center;
    font-family:'Unbounded';
    font-size:1.2rem;
`;

export const TopicSection = styled.div<MainProps>`
    width:100%;
    display:flex;
    flex-direction: column;
    font-weight: bold;
   
`;
export const Topic = styled.div<MainProps>`
     color: ${(m: MainProps) => m.fontColor || 'rgba(0,0,0,0.5)'};
     font-size:0.9em;
`;
export const Content = styled.div`

`;
export const UL = styled.ul`
    margin:10px 0 0 20px;
    padding:0;
    list-style: square outside none;
`

export const HORIZONTAL_UL = styled.ul`
    margin:10px 0 0 20px;
    padding:0;
    width:100%;
    display:flex;
    flex-wrap: wrap;
    list-style: square outside none;
`;

export const LI = styled.li`
    width:225px; 
`;
