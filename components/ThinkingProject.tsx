'use client';
import { ArtImage } from './ArtworkViewer';

import { useRef, useState } from 'react';

const paragraphs = [
 'В проекте «Образ мышления» я исследую, чем взгляд человека на мир отличается от взгляда искусственного интеллекта.',
 'Мы говорим с нейросетями как с равными: они отвечают человеческим голосом, кажутся мыслящими и чувствующими. Но видят ли они те же образы, что и мы? Я сравниваю визуальные ответы человека и ИИ на одни и те же запросы — и обнажаю пропасти восприятия, радикальные различия и неожиданные сходства.',
 'Я фотографирую обыденную среду — вещи, которые мы видим в привычной рутине, — и прошу ИИ описать каждый снимок набором характеристик. Затем передаю эти описания нейросети, генерирующей изображения. Новые картинки повторяют оригинал по цвету, настроению и фактуре, но теряют главное — ощущение живого.',
 'Этим проектом я проверяю, способен ли алгоритм увидеть в привычной реальности то же уязвимое и трепещущее, что замечает человеческий взгляд, или его оптика неизбежно превращает мир в безупречный, но безлюдный ландшафт. Не являются ли «ошибка», дрожание руки и присутствие дыхания тем единственным, что отличает наш образ мышления от машинного?',
];

export function ThinkingProject() {
 const dialog = useRef<HTMLDialogElement>(null);
 const [closing, setClosing] = useState(false);
 return <section className="thinking-project" aria-labelledby="thinking-title">
  <div className="thinking-copy">
   <header><h2 id="thinking-title">Образ<br/>мышления</h2><p className="thinking-year">2026</p></header>
   <div className="thinking-authors"><div className="thinking-avatars"><img className="thinking-avatar" src="/images/thinking-anastasia-avatar.jpg" alt="Анастасия Ленская" width="640" height="640"/><img className="thinking-avatar" src="/images/thinking-viktor-avatar.jpg" alt="Виктор Гребенюк" width="640" height="640"/></div><p>Проект создан в соавторстве<br/>Анастасии Ленской и Виктора Гребенюка</p></div>
   <div className="thinking-meta"><p>Серия из шести коллажей, каждый — соединение двух фотографий</p><p>30 000 ₽ за коллаж</p></div>
   <div className="thinking-description">{paragraphs.map((text,i)=><p key={i}>{text}</p>)}</div>
   <button className="thinking-read" onClick={()=>{setClosing(false);dialog.current?.showModal();}}>О проекте полностью <span aria-hidden="true">↗</span></button>
  </div>
  <div className="thinking-works">
   <figure><ArtImage src="/images/thinking-landscape.jpg" alt="Коллаж из проекта «Образ мышления»: горный пейзаж и изображение искусственного интеллекта" width="3508" height="1702"/><figcaption>67 × 42 см</figcaption></figure>
   <figure><ArtImage src="/images/thinking-city.jpg" alt="Коллаж из проекта «Образ мышления»: городская улица и золотистые сферы, созданные искусственным интеллектом" width="1280" height="381"/><figcaption>67 × 17 см</figcaption></figure>
  </div>
  <dialog ref={dialog} className="art-dialog art-drawer thinking-drawer" data-closing={closing} aria-labelledby="thinking-detail-title" onCancel={e=>{e.preventDefault();setClosing(true);}} onAnimationEnd={e=>{if(e.target===e.currentTarget&&closing){dialog.current?.close();setClosing(false);}}}>
   <button className="drawer-close" aria-label="Закрыть описание проекта" onClick={()=>setClosing(true)}><svg aria-hidden="true" width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><path d="m7 7 18 18M25 7 7 25"/></svg></button>
   <div className="thinking-detail"><h2 id="thinking-detail-title">Образ мышления</h2>{paragraphs.map((text,i)=><p key={i}>{text}</p>)}</div>
  </dialog>
 </section>;
}
