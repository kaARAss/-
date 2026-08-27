/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Menu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-background border-b-4 border-primary sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-[1440px] mx-auto">
          {/* Logo */}
          <div className="font-headline-lg text-4xl md:text-[48px] font-black tracking-tighter text-primary bg-caution-orange px-2 skew-x-[-10deg] uppercase leading-none flex items-center">
            CHIP BREAKING
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <a className="text-secondary-container font-bold border-b-2 border-secondary-container hover:bg-primary hover:text-background transition-all duration-100 px-2 py-1 uppercase" href="#school">
              SCHOOL
            </a>
            <a className="text-on-surface-variant font-label-caps hover:bg-primary hover:text-background transition-all duration-100 px-2 py-1 uppercase" href="#pillars">
              PILLARS
            </a>
            <a className="text-on-surface-variant font-label-caps hover:bg-primary hover:text-background transition-all duration-100 px-2 py-1 uppercase" href="#instructors">
              INSTRUCTORS
            </a>
            <a className="text-on-surface-variant font-label-caps hover:bg-primary hover:text-background transition-all duration-100 px-2 py-1 uppercase" href="#join">
              JOIN
            </a>
          </div>

          {/* CTA Button */}
          <button className="bg-primary text-background font-label-caps font-bold px-4 py-2 -rotate-2 hover:rotate-0 transition-transform hidden md:block border-4 border-outline-variant shadow-[8px_8px_0_var(--color-primary)]">
            ЗАПИСАТЬСЯ
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-primary">
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </nav>
      
      {/* Placeholder content to demonstrate stickiness */}
      <main className="p-8 max-w-[1440px] mx-auto">
        <div className="h-[200vh] border-2 border-dashed border-outline-variant p-8 text-on-surface-variant text-center opacity-50 flex items-center justify-center">
          <p className="font-label-caps tracking-widest uppercase">Scroll to see sticky navbar</p>
        </div>
      </main>
    </div>
  );
}
