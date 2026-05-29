import React, { useState, useRef, useEffect } from 'react';
import { Bot, User, Send, CheckCircle, Dumbbell } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { useLanguage } from '../LanguageContext';

interface AdvisorChatProps {
  onAddToQuote: (product: Product) => void;
  cartItemsIds: string[];
}

interface ChatMessage {
  id: string;
  sender: 'advisor' | 'customer';
  text: string;
  timestamp: string;
  recommendedProducts?: Product[];
}

export function AdvisorChat({ onAddToQuote, cartItemsIds }: AdvisorChatProps) {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize messages list once language context is ready
  useEffect(() => {
    setMessages([
      {
        id: 'm-1',
        sender: 'advisor',
        text: t.chatBotWelcome,
        timestamp: language === 'am' ? 'አሁን' : 'Just now'
      }
    ]);
  }, [t, language]);

  // Auto-scroll on new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Advisor logic - custom tailored matches based on keywords
  const handleBotReply = (userQuery: string) => {
    setIsTyping(true);

    setTimeout(() => {
      const normalizedQuery = userQuery.toLowerCase();
      let replyText = "";
      let matchedItems: Product[] = [];

      if (
        normalizedQuery.includes('muscle') || 
        normalizedQuery.includes('strength') || 
        normalizedQuery.includes('build') || 
        normalizedQuery.includes('heavy') || 
        normalizedQuery.includes('squat') ||
        normalizedQuery.includes('ጡንቻ') ||
        normalizedQuery.includes('ጥንካሬ')
      ) {
        replyText = language === 'am'
          ? "ጡንቻን እና የሰውነት ጥንካሬን በከፍተኛ ፍጥነት ለማሳደግ፣ ጠንካራ የነጻ-ክብደት እና የብረት መዋቅር ወሳኝ ነው። ለዚህም የእኛን ፕሪሚየም ስኳት ራክ (Smart Multi-Functional Power Rack) ከኦኒክስ ዱምቤሎች ጋር አጣምረው እንዲጠቀሙ እንመክራለን። ይህ ምንም ዓይነት የአካል እንቅስቃሴ ገደብ የሌለበት የተሟላ የልምምድ ሥነ-ምህዳርን ይሰጥዎታል።"
          : "To maximize muscle hypertrophy and structural strength, a central free-weight and rigid structural framework is absolute. I recommend our top-grade Smart Multi-Functional Power Rack combined with the calibrated Onyx Dumbbell set. This provides an exhaustive workout ecosystem with zero biomechanical limitations.";
        matchedItems = PRODUCTS.filter(p => p.id === 'power-cage-pro' || p.id === 'dumbbell-onyx');
      } else if (
        normalizedQuery.includes('space') || 
        normalizedQuery.includes('small') || 
        normalizedQuery.includes('apartment') || 
        normalizedQuery.includes('villa') || 
        normalizedQuery.includes('home') ||
        normalizedQuery.includes('ቦታ') ||
        normalizedQuery.includes('ቤት') ||
        normalizedQuery.includes('አፓርታማ')
      ) {
        replyText = language === 'am'
          ? "የድምፅ ንዝረት መከላከያና አነስተኛ የቤት ወለል ስፋት ቅድሚያ ለሚሰጣቸው የቅንጦት መኖሪያ ቤቶች፣ ሁለገብ የሆኑት መሣሪያዎቻችን ፍጹም ተመራጭ ናቸው። በDual Adjustable Pulley ኬብል መሣሪያ ከ40 በላይ የተለያዩ እንቅስቃሴዎችን ማድረግ ይችላሉ፣ ከ Cast-Iron Kettlebell Tower ጋር በማጣመርም ቦታ መቆጠብ ይችላሉ። የድምፅ ንዝረትን ሙሉ በሙሉ ለማስቀረት የእኛን የ25 ሚሜ ምርጥ የጎማ ምንጣፎች አይዘንጉ!"
          : "For luxurious home spaces where acoustics and floor footprint are high priorities, our multi-functional setups are perfect. You can perform over 40 isolated motions with the Dual Adjustable Pulley, and pair it with the space-saving Cast-Iron Kettlebell Tower Set. Don't forget our 25mm rubber tiles to eliminate vibrations entirely!";
        matchedItems = PRODUCTS.filter(p => p.id === 'cable-pulley-dual' || p.id === 'kettlebell-set-tower' || p.id === 'impact-flooring');
      } else if (
        normalizedQuery.includes('cardio') || 
        normalizedQuery.includes('fat') || 
        normalizedQuery.includes('lose') || 
        normalizedQuery.includes('stamina') || 
        normalizedQuery.includes('run') ||
        normalizedQuery.includes('ካርዲዮ') ||
        normalizedQuery.includes('ክብደት ለመቀነስ') ||
        normalizedQuery.includes('ሩጫ')
      ) {
        replyText = language === 'am'
          ? "ለልብና የደም ዝውውር ጤና እና ፈጣን ስብን ለማቃጠል፣ ከባድ አገልግሎት የሚሰጠው የApex X9 ትሬድሚል ከ AeroLink የአየር ብስክሌት ጋር ተዳምሮ የላቀ የስልጠና ልምድን ይሰጣል። ብስክሌቱ ከእርስዎ ጥንካሬ ጋር በራስ-ሰር የሚመጣጠን ሲሆን፣ ትሬድሚሉ ደግሞ መገጣጠሚያዎችዎ እንዳይጫኑ ይከላከላል።"
          : "For supreme cardiovascular health and explosive metabolic pacing, our heavy-duty Apex X9 Treadmill combined with the mechanical air-resistance AeroLink bike offers the ultimate training experience. The bike dynamically matches your power, while the treadmill deck prevents joint loading.";
        matchedItems = PRODUCTS.filter(p => p.id === 'treadmill-x9' || p.id === 'airbike-assault');
      } else if (
        normalizedQuery.includes('hotel') || 
        normalizedQuery.includes('corporate') || 
        normalizedQuery.includes('client') || 
        normalizedQuery.includes('commercial') ||
        normalizedQuery.includes('ሆቴል') ||
        normalizedQuery.includes('ድርጅት') ||
        normalizedQuery.includes('ቢዝነስ')
      ) {
        replyText = language === 'am'
          ? "ሰላምታ። በአዲስ አበባ ውስጥ ላሉ ከፍተኛ ደረጃ የሆቴል ጂሞች፣ የድርጅት ዌልነስ ማዕከላት ወይም የቪላ መለማመጃዎች ዘላቂነት እና የጥገና ቀላልነት ወሳኝ ናቸው። ለዚህም የካርዲዮ ንጉስ የሆነውን Apex X9 ትሬድሚልን፣ ራሱን በራሱ የሚያንቀሳቅሰውን Summit Glide Ellipticalን እና በተመሳሳይ ሰዓት ብዙ ሰዎችን በደህና የሚያስተናግደውን የDual Cable ኬብል መሳቢያን እንመክራለን።"
          : "Greetings. For high-tier commercial installations, wellness centers, or real-estate clubhouse gyms in Addis Ababa, durability and ease-of-maintenance are paramount. We recommend the heavy Apex X9 Treadmill, the Summit Glide self-generating Elliptical, and our complete Dual Cable Stack pulley which accommodates multiple users safely.";
        matchedItems = PRODUCTS.filter(p => p.id === 'treadmill-x9' || p.id === 'elliptical-glide' || p.id === 'cable-pulley-dual');
      } else {
        replyText = language === 'am'
          ? "ይህ በጣም የሚስብ ነው! በቦሌ አትላስ ሾውሩማችን ውስጥ በርካታ ፕሪሚየም ከባድ የስፖርት መሳሪያዎችን ይዘናል። ምርጫዎትን ይበልጥ ለማገዝ፤ የሚፈልጉት ለግል ቤትዎ የሚሆን ጥብቅ የስልጠና ቦታ ነው፣ የግል ማሰልጠኛ ስቱዲዮ ወይስ ሙሉ የንግድ ደረጃ የጂም ማዕከል?"
          : "That sounds fascinating! In our Bole Atlas showroom, we house premium heavy fitness systems. To help me narrow it down, are you looking to establish a compact personal home workout corner, a private personal training studio, or a full commercial-grade athletic pavilion?";
        matchedItems = PRODUCTS.slice(0, 2);
      }

      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'advisor',
          text: replyText,
          timestamp: language === 'am' ? 'አሁን' : 'Just now',
          recommendedProducts: matchedItems
        }
      ]);
      setIsTyping(false);
    }, 1250);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setMessages(prev => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'customer',
        text: userText,
        timestamp: language === 'am' ? 'አሁን' : 'Just now'
      }
    ]);

    setInputValue('');
    handleBotReply(userText);
  };

  const handleQuickQuizChoice = (text: string) => {
    setMessages(prev => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'customer',
        text: text,
        timestamp: language === 'am' ? 'አሁን' : 'Just now'
      }
    ]);
    handleBotReply(text);
  };

  return (
    <section className="py-20 bg-slate-900 border-t border-slate-950" id="consultant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text details */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-widest text-amber-500 font-mono font-bold block">{t.chatTagline}</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {t.chatHeadline}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed font-light">
              {t.chatSubtitle}
            </p>

            {/* Quick Chips suggestions */}
            <div className="space-y-3 pt-4">
              <p className="text-xs font-mono text-slate-400 font-semibold uppercase tracking-wider">{t.chatQuizTitle}</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { text: language === 'am' ? 'ቤት ውስጥ ጡንቻ መገንባት እፈልጋለሁ' : 'I want to build serious muscle at home', icon: '💪' },
                  { text: language === 'am' ? 'የአነስተኛ አፓርታማ የጂም አቀማመጥ' : 'Small apartment workout layout', icon: '🏠' },
                  { text: language === 'am' ? 'የካርዲዮና ስብ ማቃጠያ ትሬድሚል' : 'Cardio & fat loss treadmill items', icon: '🔥' },
                  { text: language === 'am' ? 'የሆቴል ጂም ማቋቋም እፈልጋለሁ' : 'Set up high-use hotel gym space', icon: '🏨' }
                ].map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickQuizChoice(chip.text)}
                    className="py-2 px-3 rounded-xl bg-slate-950 text-xs text-slate-300 border border-slate-800 hover:border-amber-500/50 hover:text-white transition-all text-left flex items-center gap-1.5 cursor-pointer max-w-full"
                  >
                    <span>{chip.icon}</span>
                    <span className="truncate">{chip.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quality assurance credentials */}
            <div className="border-l-2 border-amber-500 pl-4 py-1 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-200">{t.chatDisclaimerTitle}</p>
              <p>{t.chatDisclaimerDesc}</p>
            </div>
          </div>

          {/* Right Column Interactive Chat Container */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl h-[550px] flex flex-col justify-between" id="ai-chat-card">
            
            {/* Bot Top Banner */}
            <div className="bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-500 flex items-center justify-center text-slate-950 relative shadow-md">
                  <Bot className="w-5.5 h-5.5 stroke-[2]" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-950 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                    {language === 'am' ? 'ጆይ ፊቲነስ አማካሪ' : 'Joy Fit Advisor'}
                    <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.2 rounded uppercase tracking-wider font-mono">{language === 'am' ? 'የባለሙያ ረዳት' : 'Expert Spec System'}</span>
                  </h4>
                  <p className="text-[10px] text-slate-400">{language === 'am' ? 'የቦሌ አትላስ ሾውሩም ምናባዊ ረዳት' : 'Bole Atlas Showroom Virtual Assistant'}</p>
                </div>
              </div>
            </div>

            {/* Messages stage */}
            <div 
              ref={scrollRef}
              className="p-5 flex-1 overflow-y-auto space-y-6 custom-scrollbar bg-slate-950/65"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] ${msg.sender === 'customer' ? 'ml-auto flex-row-reverse' : ''} animate-fade-in`}
                >
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    msg.sender === 'advisor' ? 'bg-slate-800 text-amber-500 border border-slate-700' : 'bg-amber-500 text-slate-950 font-bold text-xs'
                  }`}>
                    {msg.sender === 'advisor' ? <Bot className="w-4.5 h-4.5" /> : <User className="w-4.5 h-4.5" />}
                  </div>

                  {/* Bubble wrapper */}
                  <div className="space-y-2">
                    <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                      msg.sender === 'advisor' 
                        ? 'bg-slate-900/90 border-slate-800/80 text-slate-200' 
                        : 'bg-amber-500 text-slate-950 font-medium border-amber-400'
                    }`}>
                      <p>{msg.text}</p>
                    </div>

                    {/* Integrated product recommendation cards inside chat bubble */}
                    {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {msg.recommendedProducts.map((prod) => {
                          const isInCart = cartItemsIds.includes(prod.id);
                          return (
                            <div 
                              key={prod.id} 
                              className="bg-slate-900 border border-slate-800/80 rounded-xl p-3 flex flex-col justify-between space-y-3"
                              id={`chat-rec-${prod.id}`}
                            >
                              <div className="flex items-center gap-2.5">
                                <img
                                  src={prod.image}
                                  alt={prod.name}
                                  referrerPolicy="no-referrer"
                                  className="w-10 h-10 rounded-lg object-cover bg-slate-950 border border-slate-800 shrink-0"
                                />
                                <div className="truncate">
                                  <p className="text-xs font-bold text-slate-100 truncate">{prod.name}</p>
                                  <p className="text-[10px] text-amber-500 font-semibold font-mono mt-0.5">
                                    {language === 'am' ? 'ፕሪሚየም ዕቃ' : 'Premium Import'}
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => onAddToQuote(prod)}
                                className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                                  isInCart 
                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                                    : 'bg-slate-800 text-slate-200 hover:bg-amber-500 hover:text-slate-950'
                                }`}
                                id={`chat-rec-btn-${prod.id}`}
                              >
                                {isInCart ? (
                                  <>
                                    <CheckCircle className="w-3.5 h-3.5" />
                                    <span>{t.btnAddedToQuote}</span>
                                  </>
                                ) : (
                                  <>
                                    <Dumbbell className="w-3.5 h-3.5" />
                                    <span>{t.btnAddToQuote}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing simulation */}
              {isTyping && (
                <div className="flex gap-3 max-w-[80%] animate-pulse">
                  <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 text-amber-500 flex items-center justify-center shrink-0">
                    <Bot className="w-4.5 h-4.5" />
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80 text-xs text-slate-400 flex items-center gap-2">
                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                    <span>{language === 'am' ? 'ጆይ ረዳት በመፃፍ ላይ...' : 'Joy Expert typing...'}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Footer Form */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-800 bg-slate-900 shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={t.chatInputPlaceholder}
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs sm:text-sm focus:outline-none focus:border-amber-500 transition-colors"
                  id="chat-text-input"
                />
                <button
                  type="submit"
                  className="w-12 h-12 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-md shadow-amber-500/10"
                  id="chat-send-btn"
                >
                  <Send className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
