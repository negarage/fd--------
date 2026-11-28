'use client';
import { useState } from 'react';
import { openArtwork } from './ArtworkViewer';
const defaultWorks = [
 { title: 'Выгорание №1', image: 'lenskaya-vygoranie1.jpg', info: '2024 · Холст, смешанная техника · 60 × 80 см', series: 'Выгорание' },
 { title: 'Выгорание №2', image: 'lenskaya-vygoranie2.jpg', info: '2024 · Холст, смешанная техника · 70 × 90 см', series: 'Выгорание' },
 { title: 'Диалоги с городом №5', image: 'lenskaya-dialogi-proekt5.jpg', info: '2023 · Коллаж, смешанная техника', series: 'Диалоги с городом' },
 { title: 'Диалоги с городом №8', image: 'lenskaya-dialogi-proekt8.jpg', info: '2023 · Коллаж, смешанная техника', series: 'Диалоги с городом' },
];
type Work = typeof defaultWorks[number];
type GalleryProps = { works?: Work[]; title?: string; year?: string; showFilters?: boolean; className?: string };
export function Gallery({ works = defaultWorks, title = 'Избранные работы', year = '2023 — 2024', showFilters = true, className = '' }: GalleryProps = {}) {
 const [filter,setFilter]=useState('Все');
 return <section className={`works section-pad ${className}`} id="works"><div className="section-heading"><h2>{title}</h2><span className="work-count">{year}</span></div>{showFilters && <div className="filters" aria-label="Серии работ">{['Все','Выгорание','Диалоги с городом'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>}<div className="gallery">{works.filter(w=>filter==='Все'||w.series===filter).map(w=><article className="artwork-card" key={w.image}><button className="artwork" onClick={()=>openArtwork('/images/'+w.image)}><div className="artwork-image"><img src={'/images/'+w.image} alt={w.title} loading="lazy"/></div><div className="artwork-caption"><h3>{w.title}</h3><p>{w.info}</p></div></button></article>)}</div></section>;
}
