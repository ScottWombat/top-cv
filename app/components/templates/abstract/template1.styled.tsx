import styled from 'styled-components';
import MainProps from '../styled-props';

export const Main = styled.div<MainProps>`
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

export const BackgroundLayer = styled.div<MainProps>`
  position: absolute; /* Removes from normal flow */
  top: 0;
  left: 0;
  width: 100%;
  color:black;
  z-index:3;
  overflow:hidden;
  text-align:${(m:MainProps)=> m.textAlign === 'right' ? 'right' : 'center'};
`;

export const ContentLayer = styled.div`
  position:absolute; /* Removes from normal flow */
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  color:black;
  z-index:4;
  text-align:center;
`;

export const Name = styled.div<MainProps>`
  width:100%;
  font-family: 'Oswald';
  margin-top:50px;
  margin-left:70px;
  font-size:2em;
  color:${(m: MainProps) => m.fontColor || '#000'};
  text-align:left;
`;
export const LastName = styled.div<MainProps>`
  //font-family: 'Neuropol';
  //ont-family: 'Oswald';
  font-size:2em;
  font-weight:bold;
  color:${(m: MainProps) => m.fontColor || '#000'};
  width:100%;
  text-align:left;
  margin-top:-15px;
  margin-left:70px;
`;

export const Position = styled.div<MainProps>`
margin-top:10px;
color:${(a: MainProps) => a.fontColor || '#000'};
font-family:'Unbounded';
font-size:1.2em;
width:100%;
text-align:left;
margin-left:70px;
`;

export const Tag = styled.div<MainProps>`
  width: 95%; 
  text-align:right;
  margin-left:50px;
  margin-top:0px;
  font-family:${(m: MainProps) => m.imageStyle === 'right' ? 'Oswald' : 'Montserrat'};
  font-size: ${(m: MainProps) => m.imageStyle === 'right' ? '0.8em' : '0.6em'};
  letter-spacing:4px;
  font-weight: ${(m: MainProps) => m.imageStyle === 'right' ? '800' : '400'};
  color:${(m: MainProps) => m.imageStyle === 'right' ? '#ffa500' : '#000'};
`;

export const Address = styled.div<MainProps>`
  width: 90%; 
  text-align:right;
  margin-right:0px;
  margin-top:10px;
  font-family:'Oswald';
`;

export const Objectives = styled.div<MainProps>`
    
    margin-left: 50px;
    width: 690px;
    text-align: justify;
    text-justify: inter-character;
    font-family: 'Lobster','Poppins','Lato';
    font-size:0.8em;
    font-weight: 200;
    color: rgba(0,0,0,0.8);
    //height:auto;
    display:grid;
    grid-templates-row: 100% auto;
`;

export const SquareWrapper = styled.div<MainProps>`
 font-size: 0.1rem;
  color: #e8b633;
  width: 15px;
  height: 15px;
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  margin:2px;
`;
export const TinySquare = styled.span<MainProps>`
  width: 4px;
  height:4px;
  transition: all 0.5s;
  background-color: ${(m: MainProps) => m.fontColor};
  transform: rotate(0) scale(1);
`;

export const Empty = styled.div<MainProps>`
     height: ${(m:MainProps)=>m.height || '10px'};
 `;

 export const Paragraph1 = styled.div`
    margin-top: 10px;
    width:100%;
    text-align:center;
    font-weight: none;
    font-size:1.2em;
    color: rgba(0,0,0,0.7);
    @media (max-width: 768px) {
        font-size: 0.8rem;
        font-weight: 200;
        letter-spacing: 0px;
        margin-top:5px;
    }
`;

export const Bullet = styled.div<MainProps>`

&:before {
content: '';
position: absolute;

//left: 100px;
margin-top:7px;
margin-right:0px;
width: 5px;
height: 5px;
color:#000;
background-color: ${(p:MainProps)=> p.bgColor|| '#fc9241'};
border-radius: 50%;
padding:0px;
}

`;

export const InlineFlex = styled.div`
    display: inline-flex;
    gap: 10px;
`;