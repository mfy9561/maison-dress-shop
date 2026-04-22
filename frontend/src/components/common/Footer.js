import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => (
  <footer className="bg-dark text-white mt-24">
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <h3 className="text-3xl font-sans font-light tracking-[0.2em] mb-4">MAISON</h3>
          <p className="text-gray-400 text-sm leading-relaxed font-body">
            Curating timeless pieces for the modern wardrobe. Quality, sustainability, and style in harmony.
          </p>
          <div className="flex gap-4 mt-6">
            <button className="text-gray-400 hover:text-white transition-colors"><Instagram size={18} /></button>
            <button className="text-gray-400 hover:text-white transition-colors"><Facebook size={18} /></button>
            <button className="text-gray-400 hover:text-white transition-colors"><Twitter size={18} /></button>
          </div>
        </div>

        <div>
          <h4 className="text-xs tracking-widest uppercase mb-6 text-gray-400">Shop</h4>
          <ul className="space-y-3">
            {['Women', 'Men', 'Kids', 'New Arrivals', 'Sale'].map(item => (
              <li key={item}>
                <Link to={`/products?category=${item.toLowerCase()}`} className="text-sm text-gray-400 hover:text-white transition-colors font-body">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-widest uppercase mb-6 text-gray-400">Help</h4>
          <ul className="space-y-3">
            {['Shipping & Returns', 'Size Guide', 'FAQ', 'Contact Us', 'Track Order'].map(item => (
              <li key={item}>
                <button className="text-sm text-gray-400 hover:text-white transition-colors font-body text-left">{item}</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-widest uppercase mb-6 text-gray-400">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-4 font-body">Subscribe for exclusive offers and style inspiration.</p>
          <div className="flex flex-col gap-3">
            <input type="email" placeholder="Your email address" className="bg-white/10 border border-white/20 text-white placeholder-gray-500 px-4 py-3 text-sm focus:outline-none focus:border-white/50 transition-colors font-body" />
            <button className="border border-white text-white px-6 py-3 text-xs tracking-widest uppercase font-body hover:bg-white hover:text-dark transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-500 font-body tracking-wider">© 2025 MAISON. All rights reserved.</p>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
            <button key={item} className="text-xs text-gray-500 hover:text-white transition-colors font-body">{item}</button>
          ))}
        </div>
        <div className="flex gap-3 items-center">
          <span className="text-xs text-gray-500 font-body">We accept:</span>
          {['VISA', 'MC', 'AMEX', 'STRIPE'].map(card => (
            <span key={card} className="text-xs border border-gray-700 px-2 py-1 text-gray-400 font-body">{card}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
