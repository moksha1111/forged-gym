import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const hours = [
  { day: 'Monday – Friday', time: '5:00 AM – 11:00 PM' },
  { day: 'Saturday',        time: '6:00 AM – 10:00 PM' },
  { day: 'Sunday',          time: '7:00 AM – 9:00 PM'  },
];

export default function Contact() {
  const [ref, visible] = useInView(0.1);
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="bg-black py-24 overflow-hidden">
      <div className="px-6 md:px-12 lg:px-24">
        <p className="font-body text-yellow text-xs font-semibold tracking-[0.4em] uppercase mb-3">Get In Touch</p>
        <h2 className="font-display text-white leading-none mb-16"
            style={{ fontSize: 'clamp(48px, 9vw, 120px)' }}>
          COME<br /><span className="text-outline">FIND US</span>
        </h2>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-smoke">

          {/* Left — info */}
          <div className="p-10 md:p-14 bg-iron border-b lg:border-b-0 lg:border-r border-smoke"
               style={{
                 opacity: visible ? 1 : 0,
                 transform: visible ? 'none' : 'translateX(-30px)',
                 transition: 'opacity .7s ease, transform .7s ease',
               }}>

            {/* Address block */}
            <div className="mb-10">
              <p className="font-body text-yellow text-[10px] font-bold tracking-[0.35em] uppercase mb-3">Location</p>
              <div className="flex gap-4 items-start">
                {/* Map pin SVG */}
                <svg className="w-5 h-5 text-yellow shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <div>
                  <p className="font-body text-white font-semibold text-sm">84 Industrial Ave, Unit 3</p>
                  <p className="font-body text-chalk text-sm">Brooklyn, NY 11201</p>
                </div>
              </div>
            </div>

            {/* Phone + email */}
            <div className="mb-10 space-y-4">
              <p className="font-body text-yellow text-[10px] font-bold tracking-[0.35em] uppercase mb-3">Contact</p>
              <div className="flex gap-4 items-center">
                <svg className="w-4 h-4 text-yellow shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <span className="font-body text-chalk text-sm">(718) 555-0194</span>
              </div>
              <div className="flex gap-4 items-center">
                <svg className="w-4 h-4 text-yellow shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <span className="font-body text-chalk text-sm">hello@forgedgym.com</span>
              </div>
            </div>

            {/* Hours */}
            <div>
              <p className="font-body text-yellow text-[10px] font-bold tracking-[0.35em] uppercase mb-4">Hours</p>
              <div className="space-y-2">
                {hours.map(h => (
                  <div key={h.day} className="flex justify-between gap-6">
                    <span className="font-body text-chalk text-sm">{h.day}</span>
                    <span className="font-body text-white text-sm font-semibold whitespace-nowrap">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="p-10 md:p-14 bg-steel"
               style={{
                 opacity: visible ? 1 : 0,
                 transform: visible ? 'none' : 'translateX(30px)',
                 transition: 'opacity .7s .15s ease, transform .7s .15s ease',
               }}>
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                {/* Checkmark */}
                <svg className="w-14 h-14 text-yellow mb-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p className="font-display text-white mb-3" style={{ fontSize: '36px' }}>GOT IT.</p>
                <p className="font-body text-chalk text-sm">We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-chalk text-[10px] font-bold tracking-[0.3em] uppercase block mb-2">First Name</label>
                    <input required type="text" placeholder="Marcus"
                           className="w-full bg-smoke border border-smoke/0 focus:border-yellow/50 outline-none font-body text-white text-sm px-4 py-3 placeholder:text-chalk/30 transition-colors" />
                  </div>
                  <div>
                    <label className="font-body text-chalk text-[10px] font-bold tracking-[0.3em] uppercase block mb-2">Last Name</label>
                    <input required type="text" placeholder="Cole"
                           className="w-full bg-smoke border border-smoke/0 focus:border-yellow/50 outline-none font-body text-white text-sm px-4 py-3 placeholder:text-chalk/30 transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="font-body text-chalk text-[10px] font-bold tracking-[0.3em] uppercase block mb-2">Email</label>
                  <input required type="email" placeholder="you@example.com"
                         className="w-full bg-smoke border border-smoke/0 focus:border-yellow/50 outline-none font-body text-white text-sm px-4 py-3 placeholder:text-chalk/30 transition-colors" />
                </div>

                <div>
                  <label className="font-body text-chalk text-[10px] font-bold tracking-[0.3em] uppercase block mb-2">I'm Interested In</label>
                  <select required
                          className="w-full bg-smoke border border-smoke/0 focus:border-yellow/50 outline-none font-body text-white text-sm px-4 py-3 transition-colors appearance-none cursor-pointer">
                    <option value="" disabled selected>Select a program</option>
                    <option>Drop-In Pass</option>
                    <option>Monthly Membership</option>
                    <option>Elite Coaching</option>
                    <option>Free Trial Class</option>
                  </select>
                </div>

                <div>
                  <label className="font-body text-chalk text-[10px] font-bold tracking-[0.3em] uppercase block mb-2">Message</label>
                  <textarea rows={4} placeholder="Tell us about your goals..."
                            className="w-full bg-smoke border border-smoke/0 focus:border-yellow/50 outline-none font-body text-white text-sm px-4 py-3 placeholder:text-chalk/30 transition-colors resize-none" />
                </div>

                <button type="submit"
                        className="w-full font-body font-bold text-sm uppercase tracking-[0.2em] px-6 py-4 bg-yellow text-black hover:bg-white transition-colors mt-2">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
