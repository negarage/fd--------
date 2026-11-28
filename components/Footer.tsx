export function Footer() {
 return <footer id="contact" className="portfolio-contact" aria-labelledby="contact-title">
  <div className="portfolio-contact-copy">
   <h2 id="contact-title">КОНТАКТЫ</h2>
   <p className="portfolio-contact-name">Анастасия Ленская</p>
   <div className="portfolio-socials">
    <a href="https://www.instagram.com/lenskaya_anastasia/" target="_blank" rel="noopener noreferrer"><span>Instagram</span>@lenskaya_anastasia ↗</a>
    <a href="https://t.me/alenskaya" target="_blank" rel="noopener noreferrer"><span>Telegram</span>@alenskaya ↗</a>
   </div>
   <section className="portfolio-publications" aria-labelledby="publications-title">
    <h3 id="publications-title">ПУБЛИКАЦИИ</h3>
    <a href="https://www.artmajeur.com/anastasia-lenskaya" target="_blank" rel="noopener noreferrer"><h4>ARTMAJEUR ↗</h4><p>Профиль художницы Anastasia Lenskaya<br/>Работы Sleep («Спи») и Burnout («Выгорание»)</p></a>
    <a href="https://cube.market/artists/nastia-lenskaia" target="_blank" rel="noopener noreferrer"><h4>CUBE.MARKET ↗</h4><p>Страница автора: Настя Ленская<br/>Диптих «Выгорание», 60 × 80 см; «Спи», 30 × 40 см</p></a>
   </section>
  </div>
  <figure className="portfolio-contact-photo"><img src="/images/anastasia-hero-portfolio.jpg" alt="Анастасия Ленская" width="1024" height="1280"/></figure>
  <a href="https://t.me/alenskaya" target="_blank" rel="noopener noreferrer" className="portfolio-contact-action">Написать в Telegram <span aria-hidden="true">↗</span></a>
 </footer>;
}
