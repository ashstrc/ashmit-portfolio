export const checks=[['16','Frontend checks'],['20','Backend unit tests'],['9','Database integration cases'],['21','HTTP auth checks']];
export const initialRetail=()=>({shops:{A:{stock:10,orders:[]},B:{stock:6,orders:[]}},selected:'A',message:'Select a shop and reserve synthetic inventory.'});
export function retailStep(state,action){
 if(action.type==='reset')return initialRetail();
 if(action.type==='select'&&['A','B'].includes(action.shop))return {...state,selected:action.shop,message:'Viewing Shop '+action.shop+' only.'};
 const shop=state.shops[state.selected];
 const update=(next,message)=>({...state,shops:{...state.shops,[state.selected]:next},message});
 if(action.type==='reserve'){
  const qty=action.quantity;
  if(!Number.isSafeInteger(qty)||qty<1)return {...state,message:'Choose a positive whole quantity.'};
  if(qty>shop.stock)return {...state,message:'Rejected: insufficient stock. No inventory changed.'};
  const order={id:shop.orders.length+1,quantity:qty,status:'RESERVED'};
  return update({stock:shop.stock-qty,orders:[...shop.orders,order]},'Reserved '+qty+' units in Shop '+state.selected+'.');
 }
 if(action.type==='cancel'){
  const order=shop.orders.find(o=>o.id===action.id);
  if(!order||order.status!=='RESERVED')return {...state,message:'No active reservation to cancel. Inventory unchanged.'};
  return update({stock:shop.stock+order.quantity,orders:shop.orders.map(o=>o.id===order.id?{...o,status:'CANCELLED'}:o)},'Cancelled. Restored '+order.quantity+' units exactly once.');
 }
 return state;
}
