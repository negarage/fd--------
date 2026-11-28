const groups = [
 {title:'ВЫСТАВКИ ПРОЕКТОВ',items:[['2026','«Образ мышления»','Галерея Корней, Москва'],['2025','«Диалоги с городом»','Арт-платформа Cube.Moscow, Москва'],['2024','«Стадии горевания»','КЗЦ «Миллениум», Ярославль']]},
 {title:'ЯРМАРКИ',items:[['2026','Ярмарка новых имён ВИН-ВИН','ЦСИ «Винзавод», Москва'],['2025','Ярмарка новых имён ВИН-ВИН','ЦСИ «Винзавод», Москва']]},
 {title:'КОНКУРСЫ',items:[['2023','ARTLIFE ACADEMY','Участие с проектом «Стадии горевания»']]},
];
export function Exhibitions(){return <section className="exhibitions-slide" aria-labelledby="exhibitions-title"><h2 id="exhibitions-title">ВЫСТАВКИ</h2><div className="exhibition-groups">{groups.map(group=><section className="exhibition-group" key={group.title}><h3>{group.title}</h3><ul>{group.items.map(([year,title,place])=><li key={year+title}><span className="exhibition-year">{year}</span><div><h4>{title}</h4><p>{place}</p></div></li>)}</ul></section>)}</div></section>}
