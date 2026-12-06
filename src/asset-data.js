export function themeName(value){return value==='light'?'light':'dark'}
export function themeAssets(value,placement='home'){
 const light=themeName(value)==='light';
 return {banner:light?'/giyu-banner.webp':'/zenitsu-banner-v2.webp',avatar:(placement==='profile'?!light:light)?'/avatar-sumie.webp':'/avatar-emerald.webp'};
}
export const avatarFallback='/avatar.webp';
