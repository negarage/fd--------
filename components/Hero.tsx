'use client';
import { useRef, useState } from 'react';

const statement = [
 'Я — мультидисциплинарная художница. Работаю с живописью, фотографией и коллажем, а также с искусственным интеллектом как инструментом и предметом исследования.',
 'Исследую, как человек проживает реальность и пытается от неё укрыться: эскапизм, горе, выгорание, хрупкость внутреннего мира среди внешнего хаоса. В живописи эти состояния раскрываются через образ воды, в которой тело тонет, растворяется или обретает покой.',
 'В фотографии и цифровых проектах обращаюсь к языку и коммуникации: как с нами говорит город и чем человеческий взгляд отличается от машинного. В каждой работе ищу живое и уязвимое — то, что легко упустить в повседневности.',
];

export function Hero() {
 const dialog = useRef<HTMLDialogElement>(null);
 const [closing, setClosing] = useState(false);
 return <section className="hero portfolio-intro" aria-labelledby="hero-title">
  <div className="hero-copy">
   <h1 id="hero-title">Анастасия<br/>Ленская<span className="title-dot">.</span></h1>
   <p className="hero-role">Художница</p>
   <div className="hero-statement">{statement.map((text,i)=><p key={i}>{text}</p>)}</div>
   <button className="statement-read" onClick={()=>{setClosing(false);dialog.current?.showModal();}}>Читать полностью <span aria-hidden="true">↗</span></button>
   <a className="hero-next" href="#favorite"><span>Портфолио</span><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 12h15M13 5l7 7-7 7"/></svg></a>
  </div>
  <div className="portrait"><img src="/images/anastasia-hero-portfolio.jpg" alt="Анастасия Ленская" fetchPriority="high" width="1024" height="1280"/></div>
  <dialog ref={dialog} className="art-dialog art-drawer statement-drawer" data-closing={closing} aria-labelledby="statement-title" onCancel={e=>{e.preventDefault();setClosing(true);}} onAnimationEnd={e=>{if(e.target===e.currentTarget&&closing){dialog.current?.close();setClosing(false);}}}>
   <button className="drawer-close" aria-label="Закрыть текст" onClick={()=>setClosing(true)}><svg aria-hidden="true" width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><path d="m7 7 18 18M25 7 7 25"/></svg></button>
   <div className="statement-content"><h2 id="statement-title">О моей практике</h2>{statement.map((text,i)=><p key={i}>{text}</p>)}</div>
  </dialog>
 </section>;
}
