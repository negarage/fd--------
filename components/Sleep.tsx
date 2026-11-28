'use client';
import { ArtImage } from './ArtworkViewer';

import { useRef, useState } from 'react';
const paragraphs = [
 'Грозовое небо в этой работе — страхи и опасности вокруг. Они занимают половину листа: тревог вокруг нас всегда много. На переднем плане — спокойно спящая девушка. Через это противоречие я напоминаю: важно не то, что нас окружает, а наше внутреннее состояние.',
 'Море в виде одеяла добавляет сюжету сказочности и абсурда — того странного, на грани реальности и вымысла, что иногда нам снится. Вокруг хаос, а героиня спокойно спит, потому что её укрывает море.',
];
export function Sleep() {
 const dialog=useRef<HTMLDialogElement>(null);
 const [closing,setClosing]=useState(false);
 return <section className="burnout-project sleep-project" aria-labelledby="sleep-title">
  <div className="burnout-copy">
   <header><p className="sleep-series">ИЗ СЕРИИ «ВЫГОРАНИЕ»</p><h2 id="sleep-title">СПИ</h2><p className="burnout-year">2022 г</p></header>
   <div className="burnout-description">{paragraphs.map(text=><p key={text}>{text}</p>)}</div>
   <button className="sleep-read" onClick={()=>{setClosing(false);dialog.current?.showModal();}}>О работе полностью ↗</button>
   <div className="burnout-meta"><p>Бумага, масло<br/>30 × 40 см</p><div><p className="burnout-price">60 000 ₽</p><p className="sleep-sold">Продана</p></div></div>
  </div>
  <figure className="burnout-art"><ArtImage src="/images/sleep-2022.jpg" alt="Спи — девушка, укрытая морем, под грозовым небом. Бумага, масло, 2022 год"/></figure>
  <dialog ref={dialog} className="art-dialog art-drawer thinking-drawer" data-closing={closing} aria-labelledby="sleep-detail-title" onCancel={e=>{e.preventDefault();setClosing(true);}} onAnimationEnd={e=>{if(e.target===e.currentTarget&&closing){dialog.current?.close();setClosing(false);}}}>
   <button className="drawer-close" aria-label="Закрыть описание работы" onClick={()=>setClosing(true)}><svg aria-hidden="true" width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><path d="m7 7 18 18M25 7 7 25"/></svg></button>
   <div className="thinking-detail"><h2 id="sleep-detail-title">Спи</h2>{paragraphs.map(text=><p key={text}>{text}</p>)}</div>
  </dialog>
 </section>;
}
