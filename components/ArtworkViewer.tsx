'use client';
import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
const artworks = [
 ['thinking-landscape.jpg','Образ мышления'],['thinking-city.jpg','Образ мышления'],
 ['thinking-cliffs.jpg','Образ мышления'],['thinking-clouds.jpg','Образ мышления'],
 ['thinking-street.jpg','Образ мышления'],['thinking-flowers.jpg','Образ мышления'],
 ['thinking-installation-2752.jpg','Экспозиция в пространстве'],['thinking-installation-2706.jpg','Экспозиция в пространстве'],
 ['burnout-diptych.jpg','Выгорание'],['sleep-2022.jpg','Спи'],
];
export function openArtwork(src:string){window.dispatchEvent(new CustomEvent('lenskaya:artwork',{detail:src}));}
export function ArtImage(props:ImgHTMLAttributes<HTMLImageElement>){return <button className="art-image-trigger" aria-label={'Открыть: '+props.alt} onClick={()=>openArtwork(String(props.src))}><img {...props}/></button>}
export function ArtworkViewer(){
 const dialog=useRef<HTMLDialogElement>(null);
 const [index,setIndex]=useState(0),[closing,setClosing]=useState(false),[liked,setLiked]=useState<string[]>([]);
 const start=useRef<number|null>(null);
 useEffect(()=>{
  const open=(event:Event)=>{const src=(event as CustomEvent<string>).detail.split('/').pop();const found=artworks.findIndex(([file])=>file===src);if(found<0)return;setIndex(found);setClosing(false);try{setLiked(JSON.parse(localStorage.getItem('lenskaya-liked-works')||'[]'));}catch{}dialog.current?.showModal();};
  window.addEventListener('lenskaya:artwork',open);return()=>window.removeEventListener('lenskaya:artwork',open);
 },[]);
 const move=(step:number)=>setIndex(value=>(value+step+artworks.length)%artworks.length);
 const [file,title]=artworks[index];
 const like=()=>{const next=liked.includes(file)?liked.filter(x=>x!==file):[...liked,file];setLiked(next);try{localStorage.setItem('lenskaya-liked-works',JSON.stringify(next));}catch{}};
 return <dialog ref={dialog} className="art-dialog art-drawer artwork-viewer" data-closing={closing} aria-label="Просмотр картин" onCancel={e=>{e.preventDefault();setClosing(true);}} onAnimationEnd={e=>{if(e.target===e.currentTarget&&closing){dialog.current?.close();setClosing(false);}}} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();move(1);}if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}}}>
  <button className="artwork-like detail-like" aria-label="Нравится" aria-pressed={liked.includes(file)} onClick={like}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg></button>
  <button className="drawer-close" aria-label="Закрыть картину" onClick={()=>setClosing(true)}><svg width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><path d="m7 7 18 18M25 7 7 25"/></svg></button>
  <div className="viewer-image" onPointerDown={e=>{start.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId);}} onPointerUp={e=>{if(start.current!==null&&Math.abs(e.clientX-start.current)>40)move(e.clientX<start.current?1:-1);start.current=null;}} onPointerCancel={()=>{start.current=null;}}><img key={file} src={'/images/'+file} alt={title} draggable={false}/></div>
  <div className="viewer-controls"><button aria-label="Предыдущая картина" onClick={()=>move(-1)}>←</button><div><span>{title}</span><small>{index+1} / {artworks.length}</small></div><button aria-label="Следующая картина" onClick={()=>move(1)}>→</button></div>
 </dialog>;
}
