import React from 'react';
export default function RestingCompanion({kind}){
 return <svg className="pet-rest-art" viewBox="0 0 70 92" aria-hidden="true">
 {kind==='kuro'?<g stroke="#75639c" strokeWidth="1.2" strokeLinejoin="round">
 <g className="rest-stretch"><ellipse cx="36" cy="73" rx="24" ry="12" fill="#171323"/><path d="M49 77 Q69 81 62 65 Q59 61 57 67" fill="none" stroke="#292137" strokeWidth="7" strokeLinecap="round"/><path d="M12 67 L11 49 24 58 36 49 39 67 Q38 79 25 79 Q12 79 12 67" fill="#21192f"/><g className="rest-eyes" stroke="#c49aff" strokeWidth="2"><path d="M17 68 Q20 65 23 68 M28 68 Q31 65 34 68" fill="none"/></g><path d="M23 72 L27 72" stroke="#e5b7db"/></g>
 </g>:kind==='kitsune'?<g stroke="#aabbdc" strokeWidth="1.2" strokeLinejoin="round">
 <path className="rest-tail" d="M39 77 Q65 83 65 57 Q54 64 48 48 Q34 60 39 77" fill="#e7edff"/><ellipse cx="34" cy="73" rx="19" ry="12" fill="#e7edff"/><path d="M12 65 L9 44 23 55 36 44 39 65 Q35 78 25 78 Q15 77 12 65" fill="#f6f7ff"/><path d="M13 50 L16 59 21 57 M33 50 L29 57 35 59" fill="#e6a9d0"/><path d="M17 65 L22 67 M28 67 L33 65" stroke="#7262b8" strokeWidth="2"/><g className="rest-flame" fill="#8deaff" stroke="none"><path d="M49 40 Q42 33 51 22 Q49 30 55 32 Q60 40 49 40"/><circle cx="60" cy="47" r="2"/></g>
 </g>:<g stroke="#302a49" strokeWidth="1.3" strokeLinejoin="round">
 <path d="M15 80 Q9 69 23 57 L44 57 Q57 67 53 81Z" fill="#29243e"/><rect x="17" y="36" width="36" height="28" rx="13" fill="#e6b99e"/><path d="M15 49 Q9 23 35 25 Q60 25 55 48 L45 37 39 47 31 38 23 48Z" fill="#171526"/><path d="M15 47 Q12 27 35 27 Q58 27 55 47" fill="none" stroke="#8b75c6" strokeWidth="3"/><rect x="12" y="43" width="7" height="13" rx="3" fill="#55467c"/><rect x="51" y="43" width="7" height="13" rx="3" fill="#55467c"/><path d="M25 51 L28 51 M42 51 L45 51" stroke="#241c31" strokeWidth="2"/><g className="rest-laptop"><path d="M20 64 H51 L47 81 H24Z" fill="#575274"/><path d="M18 81 H53 L56 84 H15Z" fill="#a49ac7"/><path className="rest-code" d="M31 70 L28 73 31 76 M40 70 L43 73 40 76" fill="none" stroke="#b8f7ff" strokeWidth="1.5"/></g>
 </g>}
 </svg>;
}
