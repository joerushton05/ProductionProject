//these types let TypeScript chekc the json files and give autocomplte (VS code suggests things as i type base don my types) to the editor 

export type Step = {            //one instruction in procedure shown to first responder one at a time 
  id: number;
  title: string;
  instruction: string;
  reason: string;
  source: string;
};

/**
 * full handling procedure for one type of device
 * each json file in src/data/procedures must match this shape
*/


export type Procedure = {  
  id: string;
  title: string;
  warning: string;          //key "do not" warning shown before the steps start
  steps: Step[];            //uses Steps[] means list of steps 
};