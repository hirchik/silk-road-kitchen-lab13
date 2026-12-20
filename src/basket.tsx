import type { Slot, Occupancy } from './reservations';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { dishes } from './menu';

function useCart(){
  const [slot,setSlot]=useState<Slot>();
  const bookings:Occupancy[]=[];
  const [portions,setPortions]=useState<Record<string,number>>({});
  const items=dishes.filter(d=>portions[d.id]>0).map(item=>({item,quantity:portions[item.id]}));
  const count=items.reduce((sum,i)=>sum+i.quantity,0);
  function change(id:string,amount:number){
    setPortions(p=>({...p,[id]:Math.max(0,Math.min(99,(p[id]||0)+amount))}));
  }
  return {slot,setSlot,bookings,items,count,portions,change,clear:()=>setPortions({})};
}
const Basket=createContext<ReturnType<typeof useCart>|null>(null);
export function BasketProvider({children}:{children:ReactNode}){
  const cart=useCart();
  return <Basket.Provider value={cart}>{children}</Basket.Provider>
}
export function useBasket(){return useContext(Basket)!}
