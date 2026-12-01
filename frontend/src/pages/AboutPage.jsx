import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import './StoreFlow.css';
import './AboutContact.css';

export default function AboutPage() {
  useDocumentMeta({ title: 'About us', description: 'Discover The Beauty Corner: fashion, beauty and jewellery for everyday style.' });
  return <section className="store-flow section"><div className="container">
    <header className="store-page-heading"><p className="store-eyebrow">OUR STORY</p><h1>Elegance in Every Detail</h1><p>Fashion, beauty and jewellery — thoughtfully brought together.</p></header>
    <div className="about-story">
      <p className="about-lead">The Beauty Corner is a destination for discovering pieces that help you express your own style.</p>
      <p>Explore clothing for men, women and kids, alongside cosmetics, makeup and jewellery. From everyday essentials to special finishing touches, our collection brings different parts of personal style into one place.</p>
      <p>We are building a simple shopping experience for customers across Bangladesh, with clear product information, convenient ordering and support when you need it.</p>
      <div className="about-actions"><Link className="store-primary-button" to="/shop">Explore the collection</Link><Link className="store-secondary-link" to="/contact">Get in touch</Link></div>
    </div>
  </div></section>;
}
