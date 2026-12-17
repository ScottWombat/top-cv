import styled, { keyframes } from 'styled-components';
import MainProps from '~/components/templates/styled-props';
 /*box-shadow: rgba(17, 17, 26, 0.1) 0px 4px 16px, rgba(17, 17, 26, 0.1) 0px 8px 24px, rgba(17, 17, 26, 0.1) 0px 16px 56px;*/
interface ClassicProps{
    fontFamily?:string
}
 
export const TemplateContainer = styled.div<ClassicProps>`
  position:absolute;
  margin: 0px;
  padding:0px;
  width: 794px;
  height: 2246px;
 
  display: flex;
  flex-direction: column;
  box-shadow:rgba(17, 17, 26, 0.1) 0px 4px 16px, rgba(17, 17, 26, 0.1) 0px 8px 24px, rgba(17, 17, 26, 0.1) 0px 16px 56px;
  font-family: ${(m:MainProps) => m.fontFamily || 'Raleway'};

  @media print{
    height: 200vh;
    width:100%;
  }
  
`;

export const Bar = styled.div<MainProps>`
  margin-left:5px;
  margin-right:5px;
  color: ${(m:MainProps)=> m.fontColor || '#000'}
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

export const PrintLanguageBreak = styled.div`
  @media print {
    display:block;
    height: 0;
    margin-top:150px;
   
  }
`;

