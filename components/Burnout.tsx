import { ArtImage } from './ArtworkViewer';
export function Burnout() {
 return <section className="burnout-project" aria-labelledby="burnout-title">
  <div className="burnout-copy">
   <header><h2 id="burnout-title">ВЫГОРАНИЕ</h2><p className="burnout-year">Серия, 2022 г</p></header>
   <div className="burnout-description">
    <p>Я исследую эскапизм — попытку сбежать от реальности и ответственности. Мы часто откладываем решения, но отложенные вопросы не решаются сами: бегство лишь усиливает проблему, оборачиваясь накопленной усталостью и потерей себя.</p>
    <p>Серию морских пейзажей я писала в период, когда сама избегала важных жизненных решений.</p>
   </div>
   <div className="burnout-meta"><p>Диптих, холст, масло<br/>60 × 80 см каждое полотно</p><p className="burnout-price">160 000 ₽</p></div>
  </div>
  <figure className="burnout-art"><ArtImage src="/images/burnout-diptych.jpg" alt="Выгорание — диптих из двух морских пейзажей с волнами"/></figure>
 </section>;
}
