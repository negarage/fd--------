'use client';
import { ArtImage } from './ArtworkViewer';

import { useRef, useState } from 'react';

const paragraphs = [
 'Каждая работа серии размещается на внутреннем углу стены: на одной плоскости — фотография, сделанная человеком, на другой — изображение, которое нейросеть создала по её описанию.',
 'Угол здесь — часть высказывания. Две плоскости обращены друг к другу под разными углами, как два взгляда на один и тот же мир — человеческий и машинный. Они сходятся в одной линии, но никогда не совпадают.',
 'Охватить обе стороны одинаково невозможно: чтобы рассмотреть каждую, зрителю приходится сместиться и сменить точку обзора. В этом движении он на себе ощущает разницу между тем, как смотрим мы, и тем, как «видит» алгоритм.',
];

export function ThinkingInstallation() {
 const dialog = useRef<HTMLDialogElement>(null);
 const [closing, setClosing] = useState(false);
 return <section className="thinking-project thinking-installation" aria-labelledby="installation-title">
  <div className="thinking-copy">
   <header><h2 id="installation-title">Образ<br/>мышления</h2></header>
   <p className="installation-subtitle">Экспозиция в пространстве</p>
   <div className="thinking-description">{paragraphs.map((text,i)=><p key={i}>{text}</p>)}</div>
   <button className="thinking-read" onClick={()=>{setClosing(false);dialog.current?.showModal();}}>Об экспозиции <span aria-hidden="true">↗</span></button>
  </div>
  <div className="installation-photos">
   <figure><ArtImage src="/images/thinking-installation-2752.jpg" alt="Горный пейзаж и золотистый рельеф на двух плоскостях внутреннего угла стены"/><figcaption>67 × 42 см</figcaption></figure>
   <figure><ArtImage src="/images/thinking-installation-2706.jpg" alt="Городская улица и её интерпретация нейросетью в экспозиции на углу стены"/><figcaption>67 × 42 см</figcaption></figure>
  </div>
  <dialog ref={dialog} className="art-dialog art-drawer thinking-drawer" data-closing={closing} aria-labelledby="installation-detail-title" onCancel={e=>{e.preventDefault();setClosing(true);}} onAnimationEnd={e=>{if(e.target===e.currentTarget&&closing){dialog.current?.close();setClosing(false);}}}>
   <button className="drawer-close" aria-label="Закрыть описание проекта" onClick={()=>setClosing(true)}><svg aria-hidden="true" width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><path d="m7 7 18 18M25 7 7 25"/></svg></button>
   <div className="thinking-detail"><h2 id="installation-detail-title">Экспозиция в пространстве</h2>{paragraphs.map((text,i)=><p key={i}>{text}</p>)}</div>
  </dialog>
 </section>;
}
