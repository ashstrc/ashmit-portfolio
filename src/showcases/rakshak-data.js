// General-purpose embedded engineering overview. No hardware connection.
export const modules=[
 {id:'display',title:'Touch interface',label:'DISPLAY / UI',stack:['LVGL','SPD2010','Touch input'],description:'Dedicated display, touch and LVGL driver modules organize the wearable interface.',evidence:'Display and interface source modules are present.',limit:'Display operation, responsiveness and accessibility on physical hardware were not independently tested.'},
 {id:'sensors',title:'Environmental sensing',label:'SENSORS / I2C',stack:['I2C','Barometer','IMU'],description:'Firmware contains environmental sensor reads and motion-sensor processing. The architecture separates sensor code from the display interface.',evidence:'Sensor acquisition and processing source inspected.',limit:'Calibration, accuracy and timing have not been established. No reliable navigation or positioning claim.'},
 {id:'power',title:'Battery and power',label:'POWER / ADC',stack:['ADC','Arduino C++','Power control'],description:'Battery-voltage reading and power-control functions are separated into dedicated firmware modules.',evidence:'Battery and power modules inspected.',limit:'Runtime, electrical safety, battery protection and voltage calibration require hardware validation.'},
 {id:'media',title:'Local media',label:'AUDIO / STORAGE',stack:['Audio driver','SD storage','C++'],description:'The repository includes audio, storage and local media modules alongside the interface and sensor drivers.',evidence:'Module files are present; individual media paths have not been exercised.',limit:'Playback, memory use and storage reliability remain unverified.'}
];
export function selectModule(id){return modules.find(m=>m.id===id)||modules[0]}
export const evidence=[
 ['Firmware source','Inspected','Public source contains modular embedded C/C++ files.'],
 ['Hardware build','Unverified','No board build or physical-device test performed for this case study.'],
 ['Physiological readings','Simulated','The inspected heart-rate path generates placeholder values; it is not a measurement or medical assessment.'],
 ['System readiness','Research only','No field deployment, certified safety performance or operational readiness claim.']
];
