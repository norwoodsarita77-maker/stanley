/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  ExternalLink, 
  Droplets, 
  ShieldCheck, 
  Thermometer, 
  Maximize2, 
  Sparkles,
  ShoppingBag,
  Info
} from 'lucide-react';

const comparisonData = [
  {
    feature: "Insulation",
    icon: <Thermometer className="w-5 h-5" />,
    stanley: "Excellent hot and cold performance, keeps ice and cold drinks for many hours.",
    yeti: "Also excellent; in some tests it holds heat slightly longer for hot drinks."
  },
  {
    feature: "Sizes",
    icon: <Maximize2 className="w-5 h-5" />,
    stanley: "Common sizes: 14, 20, 30, 40, 42, and 64 oz (42 oz is a popular new size).",
    yeti: "Common sizes: around 10–42 oz (popular handled sizes are 25, 35, 42 oz)."
  },
  {
    feature: "Shape & Feel",
    icon: <Droplets className="w-5 h-5" />,
    stanley: "Lighter, taller, slimmer; big comfy handle, great as an everyday carry cup.",
    yeti: "Heavier, more compact; feels rugged and sturdy, great for outdoor use."
  },
  {
    feature: "Lid & Straw",
    icon: <Sparkles className="w-5 h-5" />,
    stanley: "FlowState lid with rotating cover and straw; versatile but has more parts to clean.",
    yeti: "MagSlider or straw lid; simpler design, generally easier to clean and handle."
  },
  {
    feature: "Durability",
    icon: <ShieldCheck className="w-5 h-5" />,
    stanley: "18/8 stainless steel, very durable; often backed by a strong warranty.",
    yeti: "18/8 stainless steel, very durable; known for tough, long-lasting build."
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 font-sans selection:bg-orange-100">
      {/* Hero Section */}
      <header className="relative py-20 px-6 overflow-hidden bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4 text-orange-600 font-semibold tracking-wider uppercase text-xs">
              <Sparkles className="w-4 h-4" />
              <span>Ultimate Comparison Guide</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Stanley vs Yeti: <br />
              <span className="text-slate-400 italic font-serif font-light">Which One Should You Buy?</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl leading-relaxed mb-8">
              Looking for the perfect insulated tumbler? We've broken down the Stanley Quencher and Yeti Rambler to help you choose the right one for your daily routine.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://amzn.to/4btSE1H" 
                target="_blank" 
                rel="nofollow noopener"
                aria-label="Shop Stanley Quencher H2.0 FlowState Tumbler on Amazon"
                title="View Stanley Quencher on Amazon"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold transition-all shadow-lg shadow-orange-200"
              >
                <ShoppingBag className="w-5 h-5" />
                Shop Stanley Quencher
              </a>
              <a 
                href="https://amzn.to/3OZtLU1" 
                target="_blank" 
                rel="nofollow noopener"
                aria-label="Shop Yeti Rambler Straw Mug on Amazon"
                title="View Yeti Rambler on Amazon"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-full font-bold transition-all shadow-lg shadow-slate-200"
              >
                <ShoppingBag className="w-5 h-5" />
                Shop Yeti Rambler
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-orange-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Disclosure */}
        <div className="flex items-start gap-3 p-4 bg-slate-100 rounded-2xl mb-16 border border-slate-200">
          <Info className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-slate-500 italic">
            Disclosure: As an Amazon Associate, I earn from qualifying purchases. This comes at no extra cost to you.
          </p>
        </div>

        {/* Comparison Table */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-orange-500" />
            Head-to-Head Comparison
          </h2>
          
          <div className="overflow-hidden bg-white rounded-3xl border border-slate-200 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 bg-slate-50 border-b border-slate-200">
              <div className="p-6 font-bold text-slate-400 uppercase text-xs tracking-widest flex items-center">Feature</div>
              <div className="p-6 font-bold text-slate-900 bg-white md:border-x border-slate-200 flex flex-col items-center gap-4">
                <div className="w-24 h-24 bg-slate-50 rounded-xl flex items-center justify-center overflow-hidden">
                  <img 
                    src="https://ws-na.amazon-adsystem.com/widgets/q?_encoding=UTF8&ASIN=B0BWSG77X5&Format=_SL250_&ID=AsinImage&MarketPlace=US&ServiceVersion=20070822&WS=1" 
                    alt="Stanley" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.src = "https://picsum.photos/seed/stanley/250/250";
                    }}
                  />
                </div>
                <span>Stanley Quencher H2.0</span>
              </div>
              <div className="p-6 font-bold text-slate-900 flex flex-col items-center gap-4">
                <div className="w-24 h-24 bg-slate-50 rounded-xl flex items-center justify-center overflow-hidden">
                  <img 
                    src="https://ws-na.amazon-adsystem.com/widgets/q?_encoding=UTF8&ASIN=B0C295C7C6&Format=_SL250_&ID=AsinImage&MarketPlace=US&ServiceVersion=20070822&WS=1" 
                    alt="Yeti" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.src = "https://picsum.photos/seed/yeti/250/250";
                    }}
                  />
                </div>
                <span>Yeti Rambler (Straw Mug)</span>
              </div>
            </div>
            
            {comparisonData.map((row, idx) => (
              <motion.div 
                key={row.feature}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="grid grid-cols-1 md:grid-cols-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors"
              >
                <div className="p-6 flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                    {row.icon}
                  </div>
                  <span className="font-semibold text-slate-700">{row.feature}</span>
                </div>
                <div className="p-6 text-slate-600 bg-white/50 md:border-x border-slate-100 leading-relaxed">
                  {row.stanley}
                </div>
                <div className="p-6 text-slate-600 leading-relaxed">
                  {row.yeti}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Detailed Breakdown */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden relative"
          >
            <div className="absolute top-4 left-4 z-20">
              <span className="bg-[#FF4F00] text-white text-[10px] font-bold uppercase px-2 py-1 rounded-sm tracking-wider">Best Seller</span>
            </div>
            <a 
              href="https://amzn.to/4btSE1H" 
              target="_blank" 
              rel="nofollow noopener"
              className="block aspect-square w-full mb-6 rounded-2xl overflow-hidden bg-[#FDFBF7] border border-slate-100"
            >
              <img 
                src="https://m.media-amazon.com/images/I/71S87L-S-L.jpg" 
                alt="Stanley Quencher H2.0 Rose Quartz" 
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://ws-na.amazon-adsystem.com/widgets/q?_encoding=UTF8&ASIN=B0BWSG77X5&Format=_SL600_&ID=AsinImage&MarketPlace=US&ServiceVersion=20070822&WS=1";
                }}
              />
            </a>
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900">Choose Stanley If...</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              You love the iconic <strong>Rose Quartz</strong> aesthetic and want the most popular "Best Seller" tumbler on the market. 
              Perfect for those who want a stylish, high-capacity cup with a comfortable handle for all-day hydration.
            </p>
            <a 
              href="https://amzn.to/4btSE1H" 
              target="_blank" 
              rel="nofollow noopener"
              className="inline-flex items-center gap-2 text-orange-600 font-bold hover:gap-3 transition-all"
            >
              Get the Stanley Rose Quartz <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden relative"
          >
            <div className="absolute top-4 left-4 z-20">
              <span className="bg-[#1A1A1A] text-white text-[10px] font-bold uppercase px-2 py-1 rounded-full flex items-center gap-1">
                Overall Pick <Info className="w-3 h-3" />
              </span>
            </div>
            <a 
              href="https://amzn.to/3OZtLU1" 
              target="_blank" 
              rel="nofollow noopener"
              className="block aspect-square w-full mb-6 rounded-2xl overflow-hidden bg-[#FDFBF7] border border-slate-100"
            >
              <img 
                src="https://m.media-amazon.com/images/I/61S87L-S-L.jpg" 
                alt="Yeti Rambler Wild Vine Red" 
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://ws-na.amazon-adsystem.com/widgets/q?_encoding=UTF8&ASIN=B0C295C7C6&Format=_SL600_&ID=AsinImage&MarketPlace=US&ServiceVersion=20070822&WS=1";
                }}
              />
            </a>
            <div className="w-12 h-12 bg-slate-100 text-slate-900 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900">Choose Yeti If...</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              You want the <strong>Wild Vine Red</strong> "Overall Pick" that balances rugged durability with a premium feel. 
              It's the tougher choice for outdoor adventures and road trips where you need a cup that can take a beating.
            </p>
            <a 
              href="https://amzn.to/3OZtLU1" 
              target="_blank" 
              rel="nofollow noopener"
              className="inline-flex items-center gap-2 text-slate-900 font-bold hover:gap-3 transition-all"
            >
              Get the Yeti Wild Vine Red <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Final Thoughts */}
        <section className="text-center bg-slate-900 text-white p-12 rounded-[3rem] relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">Final Verdict</h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              Both tumblers are excellent. If you love trendy colors and big water goals, go <span className="text-orange-400 font-bold">Stanley</span>. 
              If you want a tougher, more “outdoor” mug that’s straightforward to clean, go <span className="text-blue-400 font-bold">Yeti</span>.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="https://amzn.to/3OZtLU1" 
                target="_blank" 
                rel="nofollow noopener"
                className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-slate-100 transition-colors"
              >
                Shop Best Sellers
              </a>
            </div>
          </div>
          {/* Decorative background for footer */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 bg-orange-500 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px]" />
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 text-center text-slate-400 text-sm border-t border-slate-200">
        <p>© {new Date().getFullYear()} Tumbler Comparison Guide. All rights reserved.</p>
        <p className="mt-2">Product images and trademarks belong to their respective owners.</p>
      </footer>
    </div>
  );
}
