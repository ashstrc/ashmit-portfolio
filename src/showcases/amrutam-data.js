export const repository='https://github.com/ashstrc/amrutam-healthcare-backend';
export const candidate='b5c4d5224041a0f234e1a22787541f852ba4a244';
export const verification=[['11','Policy tests'],['3','PostgreSQL integration cases'],['33','Synthetic HTTP requests'],['0','Reported audit findings']];
export const initialBooking=()=>({active:null,history:[],message:'The demo slot is available.'});
export function bookingStep(state,action){
 if(action==='reset')return initialBooking();
 if(action==='book-a'||action==='book-b'){
  const patient=action==='book-a'?'A':'B';
  if(state.active)return {...state,message:'Rejected: this slot already has an active appointment.'};
  const entry={id:state.history.length+1,patient,status:'PENDING'};
  return {active:entry.id,history:[...state.history,entry],message:'Patient '+patient+' booked the slot.'};
 }
 if(action==='cancel'){
  if(!state.active)return {...state,message:'No active appointment to cancel.'};
  return {active:null,history:state.history.map(row=>row.id===state.active?{...row,status:'CANCELLED'}:row),message:'Cancelled. The slot is available again; the old record is retained.'};
 }
 return state;
}
