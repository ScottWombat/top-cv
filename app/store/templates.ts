
//import { Template } from "./resume-type"
export interface Template {
    id?: number //will combine with template text
    templateId?: number
    type?:string
    isImageProfileRequired?:  boolean
    imageProfileStyle?: string //square,cicle
    bgImage?: string
}

export const initClassicTemplates: Template[] = [
      { id: 1,type: "classic",templateId: 1,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 2,type: "classic",templateId: 1,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 3,type: "classic",templateId: 1,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 4,type: "classic",templateId: 1,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 5,type: "classic",templateId: 2,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 6,type: "classic",templateId: 2,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 7,type: "classic",templateId: 2,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 8,type: "classic",templateId: 2,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 9,type: "classic",templateId: 2,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 10,type: "classic",templateId: 2,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 11,type: "classic",templateId: 2,isImageProfileRequired: false, imageProfileStyle: "no", bgImage: "modern_wave2"},
    
]


export const initModernTemplates: Template[] = [
      { id: 1, type: "modern",templateId: 1,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "modern_wave2"},
      { id: 2, type: "modern",templateId: 1,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "modern_wave1"},
      { id: 3, type: "modern",templateId: 1,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "modern_wave3"},
      { id: 4, type: "modern",templateId: 1,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "modern_wave4"},
      { id: 5, type: "modern",templateId: 1,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "modern_wave5"},
      { id: 6, type: "modern",templateId: 1,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "modern_wave6"},
      { id: 7, type: "modern",templateId: 2,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 8, type: "modern",templateId: 3,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 9, type: "modern",templateId: 3,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 10, type: "modern",templateId: 3,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 11, type: "modern",templateId: 4,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 12, type: "modern",templateId: 4,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 13, type: "modern",templateId: 4,isImageProfileRequired: true ,imageProfileStyle: "n", bgImage: "makeup"},
      { id: 14, type: "modern",templateId: 5,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 15, type: "modern",templateId: 6,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 16, type: "modern",templateId: 7,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 17, type: "modern",templateId: 8,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
      { id: 18, type: "modern",templateId: 9,isImageProfileRequired: true ,imageProfileStyle: "no", bgImage: "makeup"},
]


export const initAbstractTemplates: Template[] = [
      { id: 1, type: "abstract",templateId: 1, isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "makeup"},
      { id: 2, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "long_hair" },
      { id: 3, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "surfing" },
      { id: 4, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "fitness" },
      { id: 5, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "swimmer" },
      { id: 6, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "barber" },
      { id: 7, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "fruit" },
      { id: 8, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "music" },
      { id: 9, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "paint" },
      { id: 10, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "abstract_circle" },
      { id: 11, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "abstract_black_blue_dot" },
      { id: 12, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "tech" },
      { id: 13, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "city" },
      { id: 14, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: 'right',bgImage: "abstract_diagonal" },
      { id: 15, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: 'right',bgImage: "abstract_orange" },
      { id: 16, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: 'right',bgImage: "abstract_green" },
      { id: 17, type: "abstract",templateId: 1,isImageProfileRequired: false ,imageProfileStyle: null,bgImage: "beagle" },
]