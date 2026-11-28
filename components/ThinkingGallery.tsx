import { Gallery } from './Gallery';
const works = [
 { title: 'Образ мышления — 03', image: 'thinking-cliffs.jpg', info: '42 × 63 см', series: 'Образ мышления' },
 { title: 'Образ мышления — 04', image: 'thinking-clouds.jpg', info: '67 × 42 см', series: 'Образ мышления' },
 { title: 'Образ мышления — 05', image: 'thinking-street.jpg', info: '67 × 42 см', series: 'Образ мышления' },
 { title: 'Образ мышления — 06', image: 'thinking-flowers.jpg', info: '67 × 42 см', series: 'Образ мышления' },
];
export function ThinkingGallery() {
 return <Gallery works={works} title="Образ мышления" year="2026" showFilters={false} className="thinking-gallery"/>;
}
