export const INTRO_KEY='aurora-awakening-seen-v1';
export const INTRO_DURATION=4000;
export const INTRO_EXIT=650;
export function shouldShowIntro({path='/',seen=false,reduced=false,storageAvailable=true}={}){
 return path==='/'&&!seen&&!reduced&&storageAvailable;
}
export function readIntro(path,reduced,storage){
 try{return shouldShowIntro({path,reduced,seen:storage.getItem(INTRO_KEY)==='1'})}catch{return false}
}
export function rememberIntro(storage){try{storage.setItem(INTRO_KEY,'1')}catch{}}
