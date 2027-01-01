import { createRoot } from 'react-dom/client';
import Hero from './components/Hero';
import Shop from './components/Shop';
import './index.css';
import Footer from './components/Footer';
createRoot(document.getElementById('root')).render(<><Hero /><Shop /><Footer /></>);
