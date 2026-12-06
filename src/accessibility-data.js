export function motionPreference(value){return value==='reduce'?'reduce':'system'}
export function shouldReduceMotion(preference,systemReduced){return Boolean(systemReduced)||motionPreference(preference)==='reduce'}
