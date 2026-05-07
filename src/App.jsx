import React, { useState } from 'react';
import bgImage from './assets/hero-bg.png';
import originalCan from './assets/can1-original.png';
import cherryCan from './assets/can2-original.png';
import zeroCan from './assets/can3-original.png';
import strawberryCan from './assets/can4-original.png';
import creamSodaCan from './assets/can5-original.png';
import vanillaCan from './assets/can6-original.png';
import darkBerryCan from './assets/can7-original.png';
import heritageCan from './assets/can8-original.png';
import fan1 from './assets/fan1-original.png';
import fan2 from './assets/fan2-original.png';
import fan3 from './assets/fan3-original.png';
import fan4 from './assets/fan4-original.png';

// --- COMPONENTS ---
const Ticker = () => (
  <div className="bg-pepper-red py-6 overflow-hidden border-y border-white/10 relative z-20">
    <div className="flex whitespace-nowrap animate-marquee">
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className="text-white font-black uppercase tracking-[0.2em] px-10 text-sm">
          Founded in Waco, Texas back in 1885. • 23 Flavours in every drop. • The oldest major soft drink in America.
        </span>
      ))}
    </div>
  </div>
);

function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const inventory = [
    { id: 1, name: "Original 23", price: "1.99", color: "bg-[#711F25]", img: originalCan },
    { id: 2, name: "Cherry Dr Pepper", price: "2.49", color: "bg-[#910A1F]", img: cherryCan },
    { id: 3, name: "Zero Sugar", price: "1.99", color: "bg-[#111111]", img: zeroCan },
    { id: 4, name: "Strawberries & Cream", price: "2.99", color: "bg-[#FFB7C5]", img: strawberryCan },
    { id: 5, name: "Cream Soda", price: "1.99", color: "bg-[#E6C9A8]", img: creamSodaCan },
    { id: 6, name: "Cherry Vanilla", price: "1.99", color: "bg-[#D4AF37]", img: vanillaCan },
    { id: 7, name: "Dark Berry", price: "1.99", color: "bg-[#1B1B3A]", img: darkBerryCan },
    { id: 8, name: "Real Sugar", price: "1.99", color: "bg-[#4D1419]", img: heritageCan },
  ];

  const addToCart = (item) => {
    setCart([...cart, { ...item, cartId: Date.now() }]);
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.cartId !== id));
  };

  const scrollToSection = (id) => {
    setIsQuizOpen(false); 
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
    }
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) setCurrentStep(currentStep + 1);
    else setIsFinished(true);
  };

  const questions = [
    { text: "Saturday morning vibe?", options: ["City lights", "Quiet trails", "Vintage shops", "Backyard chill"] },
    { text: "Life's soundtrack?", options: ["Heavy beats", "Mellow lo-fi", "Classic rock", "Experimental"] },
    { text: "Your style?", options: ["Bold colors", "Witty comments", "Effortless cool", "Work-focused"] },
    { text: "When things get boring?", options: ["Change topic", "Add spice", "Lean into chaos", "Find new crowd"] },
    { text: "Dream landscape?", options: ["Night market", "Velvet library", "Rooftop sunset", "Desert road"] }
  ];

  return (
    <main className="antialiased font-sans bg-black min-h-screen selection:bg-pepper-red selection:text-white relative">
      
      {/* --- BACKGROUND IMAGE LAYER --- */}
      <div className="fixed inset-0 z-0">
        <img src={bgImage} className="w-full h-full object-cover opacity-50 blur-[1px]" alt="Background" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black"></div>
      </div>

      <div className="relative z-10">
        {/* HEADER UPDATED */}
        <nav className="fixed top-0 w-full z-40 bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex justify-between items-center">
          <div className="font-black text-2xl text-pepper-red tracking-tighter cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            Dr Pepper
          </div>
          <div className="hidden lg:flex gap-8 font-black text-[10px] uppercase tracking-[0.2em] text-white/40">
            <button onClick={() => scrollToSection('flavours')} className="hover:text-pepper-red transition-colors">The 23 Secrets</button>
            <button onClick={() => scrollToSection('buy')} className="hover:text-pepper-red transition-colors">Shop Vault</button>
            <button onClick={() => scrollToSection('fanzone')} className="hover:text-pepper-red transition-colors">Fan Zone</button>
            <button onClick={() => scrollToSection('story')} className="hover:text-pepper-red transition-colors">Heritage</button>
          </div>
          <div className="flex items-center gap-4">
             <button onClick={() => setIsCartOpen(true)} className="text-white hover:text-pepper-red transition-colors">
               🛒 <span className="text-[10px] bg-pepper-red px-1.5 py-0.5 rounded-full ml-1">{cart.length}</span>
             </button>
             <button onClick={() => setIsQuizOpen(true)} className="bg-pepper-red text-white text-[10px] font-black px-6 py-2.5 rounded-full uppercase tracking-widest hover:bg-white hover:text-pepper-red transition-all cursor-pointer">Take Quiz</button>
          </div>
        </nav>

        {/* HERO */}
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
          <h1 className="text-6xl md:text-9xl font-black text-white mb-6 tracking-tighter leading-[0.85] drop-shadow-2xl">
            PICK YOUR<br/> POISON.
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mb-10 font-medium italic">"Always One of a Kind."</p>
          <button onClick={() => scrollToSection('buy')} className="bg-pepper-red text-white font-black rounded-full px-12 py-5 text-lg shadow-2xl hover:bg-white hover:text-pepper-red transition-all uppercase tracking-widest">ENTER THE VAULT</button>
        </section>

        <Ticker />

        {/* NEW SECTION: THE SECRET 23 */}
        <section id="flavours" className="py-32 bg-white/5 backdrop-blur-sm px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase italic">The Secret 23.</h2>
              <p className="text-white/60 text-xl leading-relaxed mb-8">
                It isn't a cola. It isn't a root beer. It's a precise, proprietary blend of 23 unique flavours created by Charles Alderton in 1885.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 border border-white/10 rounded-2xl bg-white/5 hover:bg-pepper-red/20 transition cursor-default">
                  <span className="text-pepper-red font-black block text-2xl mb-2">Complexity</span>
                  <p className="text-white/40 text-sm uppercase tracking-widest">Multi-layered profile</p>
                </div>
                <div className="p-6 border border-white/10 rounded-2xl bg-white/5 hover:bg-pepper-red/20 transition cursor-default">
                  <span className="text-pepper-red font-black block text-2xl mb-2">Heritage</span>
                  <p className="text-white/40 text-sm uppercase tracking-widest">Original Waco Recipe</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-full border-2 border-pepper-red/20 animate-spin-slow absolute inset-0"></div>
              <div className="aspect-square bg-pepper-red/10 rounded-full flex items-center justify-center backdrop-blur-xl relative z-10 border border-white/10">
                <span className="text-white font-black text-9xl">23</span>
              </div>
            </div>
          </div>
        </section>

        {/* SHOP SECTION */}
        <section id="buy" className="py-32 bg-black/80 backdrop-blur-md px-6">
          <div className="max-w-7xl mx-auto">
             <h2 className="text-5xl font-black text-white mb-20 text-center tracking-tighter">SELECT YOUR STASH.</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
               {inventory.map((item) => (
                 <div key={item.id} className="group flex flex-col">
                   <div className={`aspect-[3/4] ${item.color} rounded-[2.5rem] mb-6 relative overflow-hidden shadow-2xl transition-all group-hover:scale-105`}>
                      <img src={item.img} className="w-full h-full object-contain p-8 drop-shadow-2xl" alt={item.name} />
                   </div>
                   <div className="flex justify-between items-start mb-6 px-2">
                     <h3 className="font-black text-xl text-white tracking-tight uppercase italic">{item.name}</h3>
                     <span className="font-black text-pepper-red tracking-widest">${item.price}</span>
                   </div>
                   <button onClick={() => addToCart(item)} className="w-full bg-white text-black py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-pepper-red hover:text-white transition-all cursor-pointer">Add to Stash</button>
                 </div>
               ))}
             </div>
          </div>
        </section>

        {/* NEW SECTION: FAN ZONE */}
       {/* NEW SECTION: FAN ZONE */}
<section id="fanzone" className="py-32 border-t border-white/5 bg-black px-6">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-white font-black text-5xl md:text-8xl mb-16 tracking-tighter">#BEAPEPPER</h2>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      
      {/* Photo 1 */}
      <div className="aspect-square bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
        <img src={fan1} alt="Fan 1" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
      </div>

      {/* Photo 2 */}
      <div className="aspect-square bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
        <img src={fan2} alt="Fan 2" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
      </div>

      {/* Photo 3 */}
      <div className="aspect-square bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
        <img src={fan3} alt="Fan 3" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
      </div>

      {/* Photo 4 */}
      <div className="aspect-square bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
        <img src={fan4} alt="Fan 4" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
      </div>

    </div>
    
    <p className="text-white/40 mt-12 uppercase tracking-[0.5em] text-xs">Post with the tag to be featured.</p>
  </div>
</section>

        {/* PROFESSIONAL FOOTER */}
        <footer id="story" className="bg-black border-t border-white/5 pt-24 pb-12 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20 text-left">
            <div>
              <div className="font-black text-3xl text-pepper-red tracking-tighter mb-6 uppercase italic">Dr Pepper</div>
              <p className="text-white/40 text-sm leading-relaxed">Defying categories since 1885. The original 23-flavour secret born in Waco, Texas. One of a kind, every time.</p>
            </div>
            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-widest mb-8">Navigation</h4>
              <ul className="text-white/40 text-sm space-y-4">
                <li onClick={() => scrollToSection('flavours')} className="hover:text-pepper-red cursor-pointer transition-colors">The Secrets</li>
                <li onClick={() => scrollToSection('buy')} className="hover:text-pepper-red cursor-pointer transition-colors">The Vault</li>
                <li onClick={() => scrollToSection('fanzone')} className="hover:text-pepper-red cursor-pointer transition-colors">Fan Zone</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-widest mb-8">Support</h4>
              <ul className="text-white/40 text-sm space-y-4">
                <li className="hover:text-pepper-red cursor-pointer">Store Locator</li>
                <li className="hover:text-pepper-red cursor-pointer">Contact Us</li>
                <li className="hover:text-pepper-red cursor-pointer">Privacy</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-widest mb-8">Social</h4>
              <div className="flex gap-4 text-white/40 font-black text-[10px] tracking-widest">
                <span className="hover:text-white transition-colors cursor-pointer">INSTAGRAM</span>
                <span className="hover:text-white transition-colors cursor-pointer">TWITTER</span>
              </div>
            </div>
          </div>
          <p className="text-center text-white/20 text-[10px] font-black tracking-[0.4em] uppercase pt-12 border-t border-white/5">© 2026 DR PEPPER/SEVEN UP, INC. ALL RIGHTS RESERVED.</p>
        </footer>
      </div>

      {/* --- CART DRAWER --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl p-10 flex flex-col">
            <h2 className="text-4xl font-black italic uppercase text-black mb-10">Your Stash</h2>
            <div className="flex-1 overflow-y-auto">
              {cart.length === 0 ? <p className="text-gray-400 italic">No flavours in the stash yet...</p> : cart.map((item) => (
                <div key={item.cartId} className="flex justify-between items-center border-b py-6 text-black">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-16 ${item.color} rounded-lg shadow-lg`}></div>
                    <h4 className="font-black uppercase italic">{item.name}</h4>
                  </div>
                  <button onClick={() => removeFromCart(item.cartId)} className="text-[10px] font-black text-gray-300 hover:text-pepper-red transition-colors">REMOVE</button>
                </div>
              ))}
            </div>
            <div className="pt-8 border-t border-gray-100">
               <div className="flex justify-between items-center mb-8">
                  <span className="font-black text-xl text-black">TOTAL</span>
                  <span className="font-black text-3xl text-pepper-red">${cart.reduce((a, b) => a + parseFloat(b.price), 0).toFixed(2)}</span>
               </div>
               <button onClick={() => alert("Success! Your flavours are being shipped.")} className="w-full bg-pepper-red text-white py-6 rounded-2xl font-black text-xl hover:bg-black transition-all">CHECKOUT NOW</button>
               <button onClick={() => setIsCartOpen(false)} className="mt-4 w-full text-gray-400 font-bold text-xs uppercase tracking-widest">Keep Shopping</button>
            </div>
          </div>
        </div>
      )}

      {/* QUIZ MODAL */}
      {isQuizOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-xl">
          <div className="bg-white rounded-[3rem] max-w-2xl w-full p-10 md:p-16 text-center relative shadow-2xl">
            <button onClick={() => { setIsQuizOpen(false); setIsFinished(false); setCurrentStep(0); }} className="absolute top-8 right-10 font-black text-pepper-red hover:scale-110 transition cursor-pointer text-xs">CLOSE [X]</button>
            {!isFinished ? (
              <div className="flex flex-col">
                <span className="text-xs font-black tracking-[0.3em] text-gray-300 uppercase mb-4">Step {currentStep + 1} of {questions.length}</span>
                <h2 className="text-3xl md:text-4xl font-black text-pepper-dark mb-10 leading-tight">{questions[currentStep].text}</h2>
                <div className="grid grid-cols-1 gap-4">
                  {questions[currentStep].options.map((option, idx) => (
                    <button key={idx} onClick={handleNext} className="w-full py-5 border-2 border-gray-100 rounded-2xl font-bold text-gray-700 hover:border-pepper-red hover:bg-pepper-red/5 hover:text-pepper-red transition-all cursor-pointer">{option}</button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="animate-in slide-in-from-bottom-8 duration-500">
                <h2 className="text-5xl font-black text-pepper-red mb-6 tracking-tighter uppercase italic">The Blueprint of Bold</h2>
                <p className="text-gray-400 mb-10 leading-relaxed italic">"You are complex, layered, and strictly one-of-a-kind. Just like the original 1885 recipe."</p>
                <button onClick={() => scrollToSection('buy')} className="bg-pepper-red text-white font-black rounded-full px-12 py-5 text-lg shadow-xl shadow-pepper-red/20 hover:bg-black transition-all cursor-pointer">CLAIM YOUR STASH</button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default App;