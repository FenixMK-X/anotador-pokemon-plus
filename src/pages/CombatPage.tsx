import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Backpack, RefreshCcw, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import React, { Component } from 'react';

class ArenaErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{position:'absolute', inset:0, zIndex:9999, backgroundColor:'black', color:'red', padding:'2rem', overflow:'auto', fontFamily:'monospace'}}>
          <h2 style={{fontSize:'1.5rem', fontWeight:'bold', marginBottom:'1rem'}}>CRASH EN BATTLE ARENA</h2>
          <p style={{marginBottom:'1rem'}}>{this.state.error?.toString()}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { EN_MOVES } from '@/data/englishNames';
import { MOVES } from '@/data/moves';
import { useCombatP2P } from '@/hooks/useCombatP2P';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toPackedShowdownFormat } from '@/lib/showdown/serializer';

// CSS para las animaciones Persona 5
const p5Styles = `
  @keyframes attackForward {
    0% { transform: translateX(0) scale(1) rotate(0deg); }
    40% { transform: translateX(-20px) scale(0.9) rotate(-5deg); }
    100% { transform: translateX(100px) scale(1.1) rotate(10deg); opacity: 0; }
  }
  @keyframes attackBack {
    0% { transform: translateX(0) scale(1) rotate(0deg); }
    40% { transform: translateX(20px) scale(0.9) rotate(5deg); }
    100% { transform: translateX(-100px) scale(1.1) rotate(-10deg); opacity: 0; }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); filter: brightness(1); }
    20% { transform: translateX(-15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
    40% { transform: translateX(15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
    60% { transform: translateX(-15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
    80% { transform: translateX(15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
  }
  @keyframes faintDrop {
    0% { transform: translateY(0) scale(1); opacity: 1; filter: grayscale(0); }
    100% { transform: translateY(100px) scale(0.5); opacity: 0; filter: grayscale(1); }
  }
  @keyframes slideIn {
    0% { transform: translateX(200px) skewX(20deg); opacity: 0; }
    100% { transform: translateX(0) skewX(0deg); opacity: 1; }
  }
  @keyframes p5Pulse {
    0%, 100% { transform: scale(1); box-shadow: 0 0 0px rgba(0,0,0,0); }
    50% { transform: scale(1.02); box-shadow: 0 0 15px rgba(220,38,38,0.5); }
  }
  @keyframes p5RayOut {
    0% { transform: translateX(-50px) scale(0.5); opacity: 0; }
    100% { transform: translateX(0) scale(1); opacity: 1; }
  }
  .p5-move-btn {
    clip-path: polygon(0 0, 100% 10%, 95% 100%, 5% 90%);
    transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  .p5-move-btn:hover:not(:disabled) {
    transform: scale(1.1) translateX(10px) !important;
    filter: brightness(1.2);
  }
  @keyframes floatAction {
    0% { transform: translate(-50%, -50%) scale(0.8) skewX(-12deg); opacity: 0; }
    20% { transform: translate(-50%, -50%) scale(1.2) skewX(-12deg); opacity: 1; }
    80% { transform: translate(-50%, -50%) scale(1) skewX(-12deg); opacity: 1; }
    100% { transform: translate(-50%, -60%) scale(0.9) skewX(-12deg); opacity: 0; }
  }
  @keyframes p5FanOutRight {
    0% { transform: translateX(-50px) scale(0.5) skewX(-12deg); opacity: 0; }
    100% { transform: translateX(0) scale(1) skewX(-12deg); opacity: 1; }
  }
  @keyframes p5FanOutUp {
    0% { transform: translateY(50px) scale(0.5) skewX(-12deg); opacity: 0; }
    100% { transform: translateY(0) scale(1) skewX(-12deg); opacity: 1; }
  }
`;


const BattleArenaView = ({ actionLog, battleRequest, battleState, isWait, isBusy, selectedAction, menuLevel, forceSwitch, setMenuLevel, handleAction, getSpriteAnimClass }: any) => {
  
              const myId = battleRequest.side?.id || 'p1';
              const oppId = myId === 'p1' ? 'p2' : 'p1';
              const myState = battleState[myId as 'p1'|'p2'];
              const oppState = battleState[oppId as 'p1'|'p2'];
              
              // Map internal menuLevel to the new UI's menu state
              let uiMenu = 'none';
              const myName = myState?.name || '???';
              const oppName = oppState?.name || 'ENEMIGO';
              if (!isWait && !isBusy && !selectedAction) {
                if (menuLevel === 'root') uiMenu = forceSwitch ? 'pokemon' : 'ataque';
                else if (menuLevel === 'pokemon') uiMenu = 'pokemon';
              }

              return (
                <div className="w-full h-full relative overflow-hidden bg-[#111] font-['Anton'] select-none">
                  
                  {/* INJECTED CSS FROM USER */}
                  <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');

                    .battle-p5-container { margin: 0; padding: 0; width: 100%; height: 100%; font-family: 'Anton', sans-serif; overflow: hidden; background-color: #111; position: absolute; inset: 0; z-index: 10; }
                    .screen-container { display: flex; width: 100%; height: 100%; position: relative; }
                    
                    /* Left Zone (70%) */
                    .split-left { width: 70%; height: 100%; position: relative; box-sizing: border-box; background: linear-gradient(to bottom, #1a001a 0%, #3a003a 50%, #000 100%); overflow: hidden; }
                    .battle-sun { position: absolute; top: 10%; left: 30%; width: 300px; height: 300px; border-radius: 50%; background: radial-gradient(circle, #df0011 0%, transparent 70%); opacity: 0.5; box-shadow: 0 0 80px #df0011; pointer-events: none; }
                    .battle-ground { position: absolute; bottom: 0; left: 0; width: 100%; height: 50%; background: linear-gradient(to top, #000 0%, #1a001a 100%); transform-origin: bottom; transform: perspective(600px) rotateX(45deg); border-top: 3px solid #df0011; box-shadow: inset 0 30px 60px rgba(0,0,0,0.9); pointer-events: none; }
                    .battle-grid { position: absolute; bottom: 0; left: -50%; width: 200%; height: 50%; background-image: linear-gradient(rgba(223, 0, 17, 0.3) 2px, transparent 2px), linear-gradient(90deg, rgba(223, 0, 17, 0.3) 2px, transparent 2px); background-size: 60px 60px; transform-origin: bottom; transform: perspective(600px) rotateX(60deg); pointer-events: none; }
                    
                    /* 3D Pads */
                    .pad-enemy { position: absolute; top: 35%; right: 15%; width: 280px; height: 90px; background: radial-gradient(ellipse, #444 0%, #111 70%); border: 3px solid #ff0044; border-radius: 50%; box-shadow: 0 15px 30px rgba(0,0,0,0.8), inset 0 0 20px rgba(255,0,68,0.5); transform: perspective(500px) rotateX(30deg); }
                    .pad-player { position: absolute; bottom: 15%; left: 10%; width: 400px; height: 130px; background: radial-gradient(ellipse, #444 0%, #111 70%); border: 3px solid #00ffcc; border-radius: 50%; box-shadow: 0 15px 30px rgba(0,0,0,0.9), inset 0 0 25px rgba(0,255,204,0.5); transform: perspective(500px) rotateX(30deg); }
                    
                    /* Right Zone (30%) */
                    .split-right { width: 30%; height: 100%; background-color: #df0011; border-left: 12px solid #000; position: relative; background-image: repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 10px, transparent 10px, transparent 20px); }
                    .battle-ui-wrapper { position: absolute; top: 42%; left: 70%; transform: translate(-50%, -50%); z-index: 1000; }
                    
                    /* UI Circle */
                    .battle-ui { position: relative; width: 800px; height: 600px; display: flex; justify-content: center; align-items: center; }
                    .main-circle { position: relative; width: 200px; height: 200px; z-index: 100; transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
                    .view-split { position: absolute; inset: 0; border-radius: 50%; border: 5px solid #fff; box-shadow: 0 5px 15px rgba(0,0,0,0.6); overflow: hidden; transition: opacity 0.3s ease; z-index: 10; }
                    .half-bg { position: absolute; width: 100%; height: 100%; transition: filter 0.2s; cursor: pointer; }
                    .view-split:hover .half-bg { filter: brightness(1.2); }
                    .top-half-bg { background: repeating-linear-gradient(-45deg, #df0011, #df0011 8px, #b8000e 8px, #b8000e 16px); clip-path: polygon(0 0, 100% 0, 100% 35%, 0 65%); }
                    .bottom-half-bg { background: repeating-linear-gradient(-45deg, #1a1a1a, #1a1a1a 8px, #000 8px, #000 16px); clip-path: polygon(0 65%, 100% 35%, 100% 100%, 0 100%); }
                    
                    .split-text { position: absolute; width: 100%; text-align: center; font-size: 34px; color: white; letter-spacing: 1px; text-shadow: 3px 3px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000; pointer-events: none; z-index: 20; font-style: italic; }
                    .top-text { top: 25px; margin-left: 10px; } .bottom-text { bottom: 25px; margin-left: -10px; }
                    .split-star { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 36px; height: 36px; z-index: 40; pointer-events: auto; cursor: pointer; transition: transform 0.2s, background-color 0.2s; background-color: #000; border: 3px solid #fff; border-radius: 50%; display: flex; justify-content: center; align-items: center; box-shadow: 0 0 8px rgba(0,0,0,0.5); }
                    .split-star:hover { transform: translate(-50%, -50%) scale(1.1) rotate(15deg); background-color: #df0011; }
                    .split-star svg { width: 26px; height: 26px; }
                    .click-zone { position: absolute; width: 100%; height: 50%; z-index: 30; } 
                    .click-top { top: 0; } .click-bottom { bottom: 0; }
                    
                    .view-full { position: absolute; inset: -15px; display: flex; justify-content: center; align-items: center; cursor: pointer; opacity: 0; pointer-events: none; transition: opacity 0.3s ease, transform 0.3s ease; transform: scale(0.8); z-index: 50; }
                    .view-full.active { opacity: 1; pointer-events: auto; transform: scale(1); }
                    .circle-bg-svg { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; filter: drop-shadow(4px 4px 5px rgba(0,0,0,0.6)); }
                    .text-wrapper { position: relative; z-index: 10; transform: rotate(-12deg); display: flex; flex-direction: column; align-items: center; }
                    .main-title { font-size: 48px; font-style: italic; color: #fff; line-height: 0.9; letter-spacing: 1px; text-shadow: 3px 3px 0 #000, -1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000, 1.5px 1.5px 0 #000, 0 4px 0 #000; }
                    .pokemon-full .main-title { color: #df0011; text-shadow: 2px 2px 0 #000, -1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff, 3px 3px 0 #000; }
                    .sub-title { font-family: sans-serif; font-weight: 900; font-size: 14px; color: #fff; display: flex; align-items: center; gap: 4px; margin-top: 2px; margin-left: 20px; text-shadow: 1px 1px 0 #000; }
                    .btn-icon { display: flex; justify-content: center; align-items: center; width: 14px; height: 14px; border: 2px solid #fff; border-radius: 50%; font-size: 10px; background-color: transparent; box-shadow: 1px 1px 0 #000; }
                    
                    /* Menus */
                    .ataque-menu { position: absolute; left: calc(50% + 75px); top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; z-index: 200; }
                    .ataque-menu .menu-item { position: absolute; left: 0; top: 0; height: 44px; margin-top: -22px; transform-origin: 0px center; opacity: 0; transform: rotate(0deg) translateY(0px); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); pointer-events: none; }
                    .ataque-menu.active .menu-item { pointer-events: auto; }
                    .attack-wrapper { display: flex; gap: 6px; height: 100%; cursor: pointer; transition: transform 0.2s ease-out; }
                    .attack-wrapper:hover { transform: scale(1.04) translateX(10px); z-index: 220; }
                    .atk-box-small, .atk-box-large { background-color: #1a1a1a; border: 4px solid #000; transform: skewX(-25deg); box-shadow: 3px 3px 0 rgba(0,0,0,0.6); transition: background-color 0.2s ease, border-color 0.2s ease; }
                    .atk-box-small { width: 48px; display: flex; justify-content: center; align-items: center; }
                    .atk-box-large { width: 250px; display: flex; align-items: center; padding-left: 25px; }
                    .attack-wrapper:hover .atk-box-small, .attack-wrapper:hover .atk-box-large, .attack-wrapper.selected .atk-box-small, .attack-wrapper.selected .atk-box-large { background-color: #df0011; border-color: #fff; }
                    .icon-unskew, .text-unskew { transform: skewX(25deg); }
                    .move-text { color: white; font-size: 26px; font-style: italic; letter-spacing: 0.5px; text-shadow: 2px 2px 0 #000, 1px 1px 0 #000; }
                    .type-icon { width: 18px; height: 18px; border-radius: 50%; box-shadow: inset -2px -2px 4px rgba(0,0,0,0.3); border: 2px solid #000; }
                    .icon-fire { background-color: #ff5500; } .icon-electric { background-color: #ffe600; } .icon-rock { background-color: #a38f6b; } .icon-dragon { background-color: #0051ff; } .icon-normal { background-color: #ccc; }
                    
                    .ataque-menu.active .item-1 { transform: translateY(-55px) rotate(-10deg); opacity: 1; transition-delay: 0.0s; z-index: 4; }
                    .ataque-menu.active .item-2 { transform: translateY(-18px) rotate(-3deg); opacity: 1; transition-delay: 0.1s; z-index: 3; }
                    .ataque-menu.active .item-3 { transform: translateY(18px) rotate(4deg); opacity: 1; transition-delay: 0.2s; z-index: 2; }
                    .ataque-menu.active .item-4 { transform: translateY(55px) rotate(11deg); opacity: 1; transition-delay: 0.3s; z-index: 1; }
                    
                    .pokemon-menu { position: absolute; left: calc(50% + 75px); top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; z-index: 200; }
                    .pokemon-menu .menu-item { position: absolute; left: 0; top: 0; height: 60px; margin-top: -30px; transform-origin: 0px center; opacity: 0; transform: rotate(0deg) translateY(0px); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); pointer-events: none; }
                    .pokemon-menu.active .menu-item { pointer-events: auto; }
                    .poke-slot { width: 60px; height: 100%; background-color: #1a1a1a; border: 4px solid #000; border-radius: 12px; transform: skewX(-10deg); display: flex; flex-direction: row; align-items: center; overflow: hidden; cursor: pointer; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); box-shadow: 2px 2px 5px rgba(0,0,0,0.5); }
                    .poke-slot:hover { width: 300px; background-color: #df0011; border-color: #fff; transform: skewX(-10deg) scale(1.05); z-index: 250; box-shadow: -4px 4px 0 rgba(0,0,0,0.8); }
                    .poke-slot.selected { width: 300px; background-color: #df0011; border-color: #fff; transform: skewX(-10deg) scale(1.05); z-index: 250; }
                    .poke-num { min-width: 60px; text-align: center; font-size: 32px; color: white; font-style: italic; text-shadow: 2px 2px 0 #000; transform: skewX(10deg); }
                    .poke-info { display: flex; justify-content: space-between; align-items: center; width: 220px; padding-left: 10px; padding-right: 20px; opacity: 0; transform: skewX(10deg); color: white; font-style: italic; font-size: 24px; white-space: nowrap; text-shadow: 2px 2px 0 #000; transition: opacity 0.2s; }
                    .poke-slot:hover .poke-info, .poke-slot.selected .poke-info { opacity: 1; transition-delay: 0.1s; }
                    
                    .pokemon-menu.active .poke-1 { transform: translateY(-140px) rotate(-15deg); opacity: 1; transition-delay: 0.0s; z-index: 5; }
                    .pokemon-menu.active .poke-2 { transform: translateY(-70px) rotate(-8deg); opacity: 1; transition-delay: 0.1s; z-index: 4; }
                    .pokemon-menu.active .poke-3 { transform: translateY(0px) rotate(0deg); opacity: 1; transition-delay: 0.2s; z-index: 3; }
                    .pokemon-menu.active .poke-4 { transform: translateY(70px) rotate(8deg); opacity: 1; transition-delay: 0.3s; z-index: 2; }
                    .pokemon-menu.active .poke-5 { transform: translateY(140px) rotate(15deg); opacity: 1; transition-delay: 0.4s; z-index: 1; }
                    .pokemon-menu.active .poke-6 { transform: translateY(210px) rotate(22deg); opacity: 1; transition-delay: 0.5s; z-index: 0; }
                    
                    /* Life bars */
                    .life-bar-container { position: absolute; width: 320px; z-index: 200; }
                    .enemy-life-bar { top: 40px; right: 30px; }
                    .user-life-bar { bottom: 40px; left: 40px; }
                    .life-bar-bg { background-color: #111; border: 4px solid #fff; padding: 10px 20px 20px 25px; transform: skewX(-20deg); position: relative; box-shadow: 8px 8px 0 rgba(0,0,0,0.8); clip-path: polygon(0 0, 100% 0, 100% 75%, 90% 100%, 0 100%); }
                    .user-life-bar .life-bar-bg::before { content: ''; position: absolute; top: -4px; left: -4px; right: -4px; bottom: -4px; border: 2px solid #00ffcc; z-index: -1; pointer-events: none; }
                    .enemy-life-bar .life-bar-bg::before { content: ''; position: absolute; top: -4px; left: -4px; right: -4px; bottom: -4px; border: 2px solid #df0011; z-index: -1; pointer-events: none; }
                    .life-bar-content { transform: skewX(20deg); }
                    .name-lvl { color: #fff; font-size: 26px; font-style: italic; letter-spacing: 1px; margin-bottom: 5px; text-shadow: 2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000; display: flex; justify-content: space-between; align-items: baseline; }
                    .lvl { font-size: 18px; color: #ffeb3b; text-shadow: 1px 1px 0 #000; }
                    .hp-track { width: 100%; height: 18px; background-color: #222; border: 3px solid #000; box-shadow: 0 0 0 2px #fff; position: relative; transform: skewX(-15deg); margin-left: -5px; }
                    .hp-fill { height: 100%; width: 100%; transition: width 0.3s ease-out; }
                    .user-life-bar .hp-fill { background-color: #00ffcc; box-shadow: inset 0 0 8px rgba(0,255,150,0.6); }
                    .enemy-life-bar .hp-fill { background-color: #ff0044; box-shadow: inset 0 0 8px rgba(255,0,0,0.6); }
                    .hp-numbers { position: absolute; bottom: -15px; right: 15px; color: #fff; font-size: 30px; font-style: italic; text-shadow: 2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000; -webkit-text-stroke: 1px #000; z-index: 5; }

                    /* Action log */
                    .battle-log-toast { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); z-index: 2000; pointer-events: none; }
                  `}</style>

                  {/* ACTION LOG TOAST */}
                  <AnimatePresence>
                    {actionLog && (
                      <motion.div 
                        initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -50, opacity: 0 }}
                        className="battle-log-toast"
                      >
                        <div className="bg-[#E60012] border-2 border-black p-3 text-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] transform -skew-x-12">
                          <span className="text-white font-black italic uppercase text-xl tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{actionLog}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="battle-p5-container">
                    <div className="screen-container">
                      
                      {/* Zona de Combate (70%) */}
                      <div className="split-left">
                        <div className="battle-sun"></div>
                        <div className="battle-ground"></div>
                        <div className="battle-grid"></div>

                        <div className="pad-enemy"></div>
                        <div className="pad-player"></div>
                        
                        {/* Sprites */}
                        {oppState && (
                          <div className="absolute top-[20%] right-[18%] z-10 w-48 h-48 md:w-64 md:h-64 flex justify-center items-end" style={{ transform: 'translateX(20px)' }}>
                            <img 
                              src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`}
                              onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`; }}
                              className={`max-h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] ${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(oppId, true)}`}
                              alt="Opponent" />
                          </div>
                        )}

                        {myState && (
                          <div className="absolute bottom-[20%] left-[12%] z-20 w-64 h-64 md:w-80 md:h-80 flex justify-center items-end" style={{ transform: 'translateX(20px)' }}>
                            <img 
                              src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`}
                              onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5back/${myState.species}.png`; }}
                              className={`max-h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] ${myState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(myId, false)}`}
                              alt="Active" />
                          </div>
                        )}

                        {/* Enemy HP */}
                        {oppState && (
                          <div className="life-bar-container enemy-life-bar">
                            <div className="life-bar-bg">
                              <div className="life-bar-content">
                                <div className="name-lvl">{oppName.toUpperCase()} <span className="lvl">Lv. {oppState.rawDetails?.match(/L(\d+)/)?.[1] || '50'}</span></div>
                                <div className="hp-track">
                                  <div className="hp-fill" style={{ width: `${(() => {
                                    const m = (oppState.hp||'').match(/^(\d+)\/(\d+)/);
                                    return m ? (parseInt(m[1])/parseInt(m[2]))*100 : (oppState.hp?.includes('fnt') ? 0 : 100);
                                  })()}%` }}></div>
                                </div>
                              </div>
                            </div>
                            <div className="hp-numbers">{(oppState.hp||'').match(/^(\d+)\/(\d+)/)?.[0] || (oppState.hp?.includes('fnt') ? 'KO' : '???')}</div>
                          </div>
                        )}

                        {/* Player HP */}
                        {myState && (
                          <div className="life-bar-container user-life-bar">
                            <div className="life-bar-bg">
                              <div className="life-bar-content">
                                <div className="name-lvl">{myName.toUpperCase()} <span className="lvl">Lv. {myState.rawDetails?.match(/L(\d+)/)?.[1] || '50'}</span></div>
                                <div className="hp-track">
                                  <div className="hp-fill" style={{ width: `${(() => {
                                    const m = (myState.hp||'').match(/^(\d+)\/(\d+)/);
                                    return m ? (parseInt(m[1])/parseInt(m[2]))*100 : (myState.hp?.includes('fnt') ? 0 : 100);
                                  })()}%` }}></div>
                                </div>
                              </div>
                            </div>
                            <div className="hp-numbers">{(myState.hp||'').match(/^(\d+)\/(\d+)/)?.[0] || (myState.hp?.includes('fnt') ? 'KO' : '???')}</div>
                          </div>
                        )}
                      </div>

                      {/* Zona de Interfaz (30%) */}
                      <div className="split-right"></div>

                      {/* UI Central */}
                      <div className="battle-ui-wrapper">
                        <div className="battle-ui">
                          
                          {/* Main Circle Logic */}
                          <div className="main-circle" style={{ transform: uiMenu === 'ataque' ? 'rotate(360deg)' : uiMenu === 'pokemon' ? 'rotate(-360deg)' : 'rotate(0deg)' }}>
                            <div className="view-split" style={{ opacity: uiMenu === 'none' ? '1' : '0', pointerEvents: uiMenu === 'none' ? 'auto' : 'none' }}>
                              <div className="half-bg top-half-bg"></div>
                              <div className="half-bg bottom-half-bg"></div>
                              <div className="split-text top-text">ATAQUE</div>
                              <div className="split-text bottom-text">EQUIPO</div>
                              <div className="click-zone click-top" onClick={() => !forceSwitch && setMenuLevel(menuLevel === 'root' ? 'none' : 'root')}></div>
                              <div className="click-zone click-bottom" onClick={() => !forceSwitch && setMenuLevel(menuLevel === 'pokemon' ? 'none' : 'pokemon')}></div>
                            </div>
                            
                            <div className="split-star" onClick={() => !forceSwitch && setMenuLevel('root')}>
                              <svg viewBox="0 0 100 100">
                                <polygon points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40" fill="#111" stroke="#fff" strokeWidth="8" strokeLinejoin="round"/>
                                <polygon points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40" fill="#fff"/>
                                <polygon points="50,20 55,45 80,50 55,55 50,80 45,55 20,50 45,45" fill="#df0011"/>
                              </svg>
                            </div>

                            {/* Ataque Full View */}
                            <div className={`view-full ataque-full ${uiMenu === 'ataque' ? 'active' : ''}`} onClick={() => setMenuLevel('none')}>
                              <svg className="circle-bg-svg" viewBox="0 0 210 210">
                                <circle cx="105" cy="105" r="85" fill="#df0011" />
                                <path d="M 30 145 A 85 85 0 1 1 185 135" fill="none" stroke="#000" strokeWidth="14" />
                                <path d="M 20 155 A 95 95 0 1 1 198 125" fill="none" stroke="#fff" strokeWidth="3" />
                                <path d="M 20 135 Q 35 185 90 200 L 80 180 Q 40 165 33 140 Z" fill="#111" stroke="#fff" strokeWidth="2" />
                              </svg>
                              <div className="text-wrapper">
                                <div className="main-title">ATAQUE</div>
                                <div className="sub-title"><span className="btn-icon">✖</span> VOLVER</div>
                              </div>
                            </div>

                            {/* Pokemon Full View */}
                            <div className={`view-full pokemon-full ${uiMenu === 'pokemon' ? 'active' : ''}`} onClick={() => !forceSwitch && setMenuLevel('none')}>
                              <svg className="circle-bg-svg" viewBox="0 0 210 210">
                                <circle cx="105" cy="105" r="85" fill="#111" />
                                <path d="M 30 145 A 85 85 0 1 1 185 135" fill="none" stroke="#df0011" strokeWidth="14" />
                                <path d="M 20 155 A 95 95 0 1 1 198 125" fill="none" stroke="#fff" strokeWidth="3" />
                                <path d="M 20 135 Q 35 185 90 200 L 80 180 Q 40 165 33 140 Z" fill="#df0011" stroke="#fff" strokeWidth="2" />
                              </svg>
                              <div className="text-wrapper">
                                <div className="main-title" style={{ fontSize: '38px' }}>EQUIPO</div>
                                <div className="sub-title"><span className="btn-icon">✖</span> VOLVER</div>
                              </div>
                            </div>
                          </div>

                          {/* MENUS DYNAMIC */}
                          {/* Menu Ataque */}
                          <div className={`ataque-menu ${uiMenu === 'ataque' ? 'active' : ''}`}>
                            {battleRequest?.active?.[0]?.moves?.map((move: any, idx: number) => {
                              const actionName = `move ${idx + 1}`;
                              const isSelected = selectedAction === actionName;
                              const isDisabled = move.disabled;
                              return (
                                <div key={idx} className={`menu-item item-${idx+1}`}>
                                  <div className={`attack-wrapper ${isSelected ? 'selected' : ''}`} onClick={() => !isDisabled && handleAction(actionName)}>
                                    <div className="atk-box-small">
                                      <div className="icon-unskew">
                                        <div className={`type-icon icon-normal`}></div>
                                      </div>
                                    </div>
                                    <div className="atk-box-large">
                                      <div className="text-unskew">
                                        <span className="move-text">{isSelected ? 'ESPERANDO...' : move.move?.toUpperCase() || '???'}</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Menu Pokemon */}
                          <div className={`pokemon-menu ${uiMenu === 'pokemon' ? 'active' : ''}`}>
                            {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                                const actionName = `switch ${idx + 1}`;
                                const isSelected = selectedAction === actionName;
                                const isFainted = poke.condition === '0 fnt';
                                const isCurrentActive = poke.active && !isFainted;
                                return (
                                  <div key={idx} className={`menu-item poke-${idx+1}`}>
                                    <div className={`poke-slot ${isSelected ? 'selected' : ''}`} onClick={() => !isCurrentActive && !isFainted && handleAction(actionName)}>
                                      <div className="poke-num">{idx + 1}</div>
                                      <div className="poke-info">
                                        <span>{isSelected ? 'ESPERANDO...' : poke.ident?.substring(4)}</span>
                                        <span style={{ fontSize: '16px', opacity: 0.8 }}>{poke.condition}</span>
                                      </div>
                                    </div>
                                  </div>
                                );
                            })}
                          </div>
                          
                          {/* Waiting State Full Overrides */}
                          {(isWait || isBusy) && !selectedAction && (
                            <div className="absolute inset-0 flex items-center justify-center z-[1000] bg-black/50 pointer-events-none">
                               <div className="text-[#E60012] font-black italic uppercase text-4xl animate-pulse text-shadow-[2px_2px_0_#000]">Esperando al rival...</div>
                            </div>
                          )}

                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            
};

export default function CombatPage() {
  const navigate = useNavigate();
  const { status, error, roomId, isHost, hostGame, joinGame, sendMessage, setOnMessage, disconnect } = useCombatP2P();
  
  const [inputRoom, setInputRoom] = useState('');
  const [battleRequest, setBattleRequest] = useState<any>(null);
  const [battleState, setBattleState] = useState<{ p1: any, p2: any }>({ p1: null, p2: null });
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [actionLog, setActionLog] = useState<string>('');
  const [logQueue, setLogQueue] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [spriteAnim, setSpriteAnim] = useState<{ p1: string, p2: string }>({ p1: '', p2: '' });
  const [menuLevel, setMenuLevel] = useState<'none'|'root'|'moves'|'pokemon'>('none');
  const engineRef = useRef<LocalBattleEngine | null>(null);

  const moveTypes = useRef<Record<string, string>>({});
  useEffect(() => {
    if (Object.keys(moveTypes.current).length === 0) {
      const map: Record<string, string> = {};
      for (const [id, enName] of Object.entries(EN_MOVES)) {
        const type = MOVES[Number(id)]?.type;
        if (type) map[enName.toLowerCase().replace(/[^a-z0-9]/g, '')] = type;
      }
      moveTypes.current = map;
    }
  }, []);

  const TYPE_COLORS_MAP: Record<string, string> = {
    fire: '#f08030', water: '#6890f0', grass: '#78c850', electric: '#f8d030',
    ice: '#98d8d8', fighting: '#c03028', poison: '#a040a0', ground: '#e0c068',
    flying: '#a890f0', psychic: '#f85888', bug: '#a8b820', rock: '#b8a038',
    ghost: '#705898', dragon: '#7038f8', dark: '#705848', steel: '#b8b8d0', fairy: '#ee99ac', normal: '#a8a878'
  };
  const TYPE_ICONS: Record<string, string> = {
    fire: '🔥', water: '💧', grass: '🌿', electric: '⚡', ice: '❄️', fighting: '👊', poison: '☠️', ground: '🌍',
    flying: '🌪️', psychic: '👁️', bug: '🐛', rock: '🪨', ghost: '👻', dragon: '🐉', dark: '🌙', steel: '⚙️', fairy: '✨', normal: '⭐'
  };
  const getTypeIcon = (moveNameRaw: string) => {
    const moveId = moveNameRaw.toLowerCase().replace(/[^a-z0-9]/g, '');
    const type = moveTypes.current[moveId] || 'normal';
    return <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border-2 border-black mr-1 text-[11px]" style={{backgroundColor: TYPE_COLORS_MAP[type] || TYPE_COLORS_MAP.normal}}>{TYPE_ICONS[type] || TYPE_ICONS.normal}</span>;
  };

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = p5Styles;
    document.head.appendChild(styleSheet);
    return () => { document.head.removeChild(styleSheet); };
  }, []);

  const handleBattleLog = (chunk: string) => {
    const lines = chunk.split('\n').filter(l => l.trim());
    setLogQueue(prev => [...prev, ...lines]);
  };

  useEffect(() => {
    if (status === 'idle' || status === 'error') {
      if (engineRef.current) { engineRef.current.destroy(); engineRef.current = null; }
      setLogQueue([]);
      setBattleState({ p1: null, p2: null });
      setBattleRequest(null);
    }
  }, [status]);

  useEffect(() => {
    return () => { if (engineRef.current) { engineRef.current.destroy(); engineRef.current = null; } };
  }, []);

  // Queue animation processor
  useEffect(() => {
    if (logQueue.length === 0 || isAnimating) return;
    setIsAnimating(true);
    const line = logQueue[0];
    let delay = 30;

    if (line.startsWith('|request|')) {
      try {
        const reqJson = JSON.parse(line.substring(9));
        setBattleRequest(reqJson);
        setSelectedAction(null);
        setMenuLevel('root');
      } catch(e) { console.error("Error parsing request JSON:", e); }
    } else {
      const parts = line.split('|');
      const action = parts[1];

            if (action === 'move') {
        const attackerSide = (parts[2]?.substring(0, 2) || '') as 'p1'|'p2';
        const moveName = parts[3] || '';
        setActionLog(`${parts[2]?.substring(5)} usó ${moveName}!`);
        if (attackerSide === 'p1' || attackerSide === 'p2') {
          setSpriteAnim(prev => ({ ...prev, [attackerSide]: 'attack' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [attackerSide]: '' })), 500);
        }
        delay = 800;
      } else if (action === '-damage' || action === '-heal') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const hp = parts[3] || '';
        if (player === 'p1' || player === 'p2') {
          setSpriteAnim(prev => ({ ...prev, [player]: 'hit' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [player]: '' })), 400);
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp } }));
        }
        if (action === '-heal') setActionLog('Se recuperó HP.');
        delay = 1200;
      } else if (action === 'switch' || action === 'drag') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const name = parts[2]?.substring(5) || '';
        const rawDetails = parts[3] || '';
        const species = rawDetails.split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
        const hp = parts[4] || '';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { name, species, hp, rawDetails } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'enter' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [player]: '' })), 600);
        }
        setActionLog(`¡${name} entró al campo!`);
        delay = 900;
      } else if (action === 'faint') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp: '0 fnt' } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'faint' }));
        }
        setActionLog(`${parts[2]?.substring(5)} se debilitó...`);
        delay = 1200;
      } else if (action === '-supereffective') {
        setActionLog('¡Es súper efectivo!'); delay = 600;
      } else if (action === '-resisted') {
        setActionLog('No es muy efectivo...'); delay = 600;
      } else if (action === '-crit') {
        setActionLog('¡Golpe crítico!'); delay = 500;
      } else if (action === '-miss') {
        setActionLog('¡El ataque falló!'); delay = 800;
      } else if (action === '-immune') {
        const pokeName = parts[2] ? parts[2].substring(5) : 'el objetivo';
        setActionLog(`¡No afecta a ${pokeName}!`); delay = 1000;
      } else if (action === '-fail') {
        setActionLog('¡Pero falló!'); delay = 800;
      } else if (action === '-block') {
        setActionLog('¡El ataque fue bloqueado!'); delay = 800;
      } else if (action === '-prepare') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        const moveName = parts[3] || '';
        setActionLog(`¡${pokeName} se está preparando para ${moveName}!`); delay = 1000;
      } else if (action === '-mustrecharge') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡${pokeName} debe recargar energía!`); delay = 1000;
      } else if (action === '-weather') {
        const weather = parts[2] || '';
        if (weather && weather !== 'none') {
          setActionLog(`El clima cambió a ${weather}`); delay = 1000;
        } else if (weather === 'none') {
          setActionLog('El clima se despejó'); delay = 1000;
        }
      } else if (action === '-fieldstart') {
        const field = parts[2] || '';
        setActionLog(`Se activó ${field}`); delay = 1000;
      } else if (action === '-fieldend') {
        const field = parts[2] || '';
        setActionLog(`${field} terminó`); delay = 1000;
      } else if (action === '-sidestart') {
        const side = parts[2] || '';
        const effect = parts[3] || '';
        setActionLog(`${effect} afecta al equipo ${side}`); delay = 1000;
      } else if (action === '-sideend') {
        const side = parts[2] || '';
        const effect = parts[3] || '';
        setActionLog(`${effect} desapareció del equipo ${side}`); delay = 1000;
      } else if (action === '-boost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡Estadísticas de ${pokeName} subieron!`); delay = 800;
      } else if (action === '-unboost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡Estadísticas de ${pokeName} bajaron!`); delay = 800;
      } else if (action === '-status') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡${pokeName} sufre un problema de estado!`); delay = 800;
      } else if (action === '-curestatus') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡${pokeName} se ha curado!`); delay = 800;
      } else if (action === 'turn') {
        setActionLog(`--- Turno ${parts[2]} ---`); delay = 400;
      } else if (action === 'start') {
        setActionLog('¡Comienza la batalla!'); delay = 600;
      }
    }

    setTimeout(() => { setLogQueue(prev => prev.slice(1)); setIsAnimating(false); }, delay);
  }, [logQueue, isAnimating]);

  const getMyPackedTeam = () => {
    try {
      const stored = localStorage.getItem('megalocker-team-save');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.team) return toPackedShowdownFormat(parsed.team);
      }
    } catch(e) { console.error(e); }
    return '';
  };

  useEffect(() => {
    if (status === 'connected' && !isHost) {
      const myTeam = getMyPackedTeam();
      sendMessage({ type: 'TEAM_DATA', payload: myTeam });
    }
  }, [status, isHost, sendMessage]);

  useEffect(() => {
    setOnMessage((msg) => {
      if (msg.type === 'BATTLE_LOG') {
        handleBattleLog(msg.payload);
      } else if (msg.type === 'CHOICE' && isHost && engineRef.current) {
        engineRef.current.sendP2Choice(msg.payload);
      } else if (msg.type === 'TEAM_DATA' && isHost && !engineRef.current) {
        const clientTeam = msg.payload;
        const hostTeam = getMyPackedTeam();
        engineRef.current = new LocalBattleEngine();
        engineRef.current.setCallbacks(
          (chunk) => { handleBattleLog(chunk); },
          (chunk) => { sendMessage({ type: 'BATTLE_LOG', payload: chunk }); }
        );
        engineRef.current.startBattle("Host", "Client", hostTeam, clientTeam);
      }
    });
  }, [setOnMessage, isHost, sendMessage]);

  const handleSend = (cmd: string) => {
    if (!cmd.trim()) return;
    if (isHost && engineRef.current) engineRef.current.sendP1Choice(cmd);
    else sendMessage({ type: 'CHOICE', payload: cmd });
  };

  const getSpriteAnimClass = (side: string, isBack: boolean) => {
    const anim = spriteAnim[side as 'p1' | 'p2'];
    if (anim === 'attack') return isBack ? 'animate-[attackForward_0.4s_ease-out]' : 'animate-[attackBack_0.4s_ease-out]';
    if (anim === 'hit') return 'animate-[shake_0.3s_ease-in-out]';
    if (anim === 'faint') return 'animate-[faintDrop_0.8s_ease-in_forwards]';
    if (anim === 'enter') return 'animate-[slideIn_0.5s_ease-out]';
    return '';
  };

  const handleAction = (action: string) => {
    if (selectedAction === action) { handleSend('cancel'); setSelectedAction(null); setMenuLevel('none'); return; }
    if (selectedAction) handleSend('cancel');
    setSelectedAction(action);
    handleSend(action);
  };

  const HpBar = ({ hp, name, rawDetails, isOpponent }: { hp: string, name: string, rawDetails: string, isOpponent: boolean }) => {
    const safeHp = hp || '';
    const hpMatch = safeHp.match(/^(\d+)\/(\d+)/);
    const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (safeHp.includes('fnt') ? 0 : 100);
    const hpColor = hpPct > 50 ? 'bg-[#55ff55]' : hpPct > 20 ? 'bg-yellow-400' : 'bg-red-500';
    const hpText = hpMatch ? `${hpMatch[1]}/${hpMatch[2]}` : safeHp.includes('fnt') ? '0/0' : '???';
    const matchLvl = rawDetails?.match(/L(\d+)/);
    const level = matchLvl ? matchLvl[1] : '50';

    return (
      <div className={`relative ${isOpponent ? 'w-56 sm:w-64' : 'w-64 sm:w-72'} transform -skew-x-12 z-20`}>
        <div className="absolute inset-0 bg-red-600 shadow-[4px_4px_0_0_rgba(0,0,0,1)] z-0" 
             style={{ clipPath: 'polygon(0 15%, 100% 0, 95% 85%, 5% 100%)' }} />
        <div className="relative z-10 p-2 sm:p-3">
          <div className="flex justify-between items-baseline mb-1 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
            <span className="text-white font-black italic uppercase text-lg sm:text-xl tracking-wider leading-none truncate pr-2">{name}</span>
            <span className="text-yellow-400 font-black italic text-sm sm:text-base leading-none">L{level}</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="text-[#55ff55] font-black italic text-sm sm:text-base drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">HP</span>
            <div className="flex-1 h-3 sm:h-4 bg-gray-900 border-2 border-black rounded-r-md overflow-hidden relative">
              <div className={`${hpColor} h-full transition-all duration-1000 ease-out`} style={{ width: `${hpPct}%` }} />
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/30" />
            </div>
          </div>
          <div className="text-right mt-1">
            <span className="text-white font-black italic text-xl sm:text-2xl drop-shadow-[2px_2px_0_rgba(0,0,0,1)] tracking-widest">{hpText}</span>
          </div>
        </div>
      </div>
    );
  };

  const isBusy = isAnimating || logQueue.length > 0;
  const isWait = battleRequest?.wait;
  const forceSwitch = battleRequest?.forceSwitch;
  if (forceSwitch && menuLevel !== 'pokemon') setMenuLevel('pokemon');

  return (
    <div className="h-[100svh] flex flex-col bg-gray-900 text-white font-sans overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black z-50 shadow-lg">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold italic tracking-wider">COMBATE P2P</h1>
        </div>
        {status === 'connected' && (
          <div className="flex gap-4 items-center">
            <span className="text-xs text-gray-400 font-mono">Sala: {roomId} ({isHost ? 'Host' : 'Client'})</span>
            <Button variant="destructive" size="sm" onClick={disconnect}>Salir</Button>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col w-full relative">
        {/* LOBBY - Create/Join Room */}
        {(status === 'idle' || status === 'error') ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6 bg-black/40 p-8 rounded-2xl border border-white/10 shadow-2xl">
              <div className="text-center">
                <h2 className="text-3xl font-black italic uppercase text-red-500 mb-2 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">SALA DE COMBATE</h2>
                <p className="text-white/70">Conéctate vía WebRTC para luchar.</p>
              </div>
              <Input 
                placeholder="ID de la Sala (ej: mi-sala-123)"
                value={inputRoom}
                onChange={(e) => setInputRoom(e.target.value)}
                className="text-center text-lg h-14 bg-black/60 border-red-500/30 text-white placeholder:text-white/30 font-mono tracking-widest uppercase"
              />
              <div className="flex flex-col gap-3">
                <Button className="w-full h-14 text-lg font-black italic uppercase bg-red-600 hover:bg-red-500 text-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-transform active:translate-y-1 active:shadow-none" 
                  onClick={() => hostGame(inputRoom || 'SALA-' + Math.floor(Math.random()*10000))}>
                  Crear Sala
                </Button>
                <Button className="w-full h-14 text-lg font-black italic uppercase bg-white text-black border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-transform active:translate-y-1 active:shadow-none hover:bg-gray-200" 
                  onClick={() => joinGame(inputRoom)} disabled={!inputRoom}>
                  Unirse
                </Button>
              </div>
              {error && <p className="text-red-500 text-sm text-center bg-red-500/10 p-3 rounded font-bold border border-red-500/20">{error}</p>}
            </div>
          </div>
        ) : status === 'connecting' ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="text-red-500 font-black italic uppercase text-2xl animate-pulse">Conectando...</div>
          </div>

        /* TEAM PREVIEW */
        ) : battleRequest?.teamPreview ? (
          <div className="flex-1 flex flex-col p-4 bg-gradient-to-br from-red-900 to-black relative">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black italic uppercase text-red-500 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">¡Elige tu líder!</h2>
              <p className="text-sm text-white/70">Selecciona el Pokémon con el que vas a empezar.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto w-full flex-1 content-start">
              {battleRequest.side?.pokemon?.map((poke: any, idx: number) => {
                const species = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                const actionName = `team ${idx + 1}`;
                const isSelected = selectedAction === actionName;
                return (
                  <button key={idx}
                    className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-4 transition-all transform -skew-x-6 ${isSelected ? 'bg-red-600 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] scale-105' : 'bg-black border-red-600 shadow-[4px_4px_0_0_rgba(220,38,38,0.5)] hover:bg-gray-900 hover:scale-105'}`}
                    onClick={() => handleAction(actionName)}>
                    <div className="h-20 w-20 flex items-center justify-center mb-2 drop-shadow-[2px_2px_2px_rgba(0,0,0,0.8)]">
                      <img src={`https://play.pokemonshowdown.com/sprites/ani/${species}.gif`} onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${species}.png`; }} alt={species} className="max-h-full max-w-full" />
                    </div>
                    <span className="text-sm font-black italic uppercase tracking-wider">{poke.ident?.substring(4) || '???'}</span>
                  </button>
                );
              })}
            </div>
          </div>

                /* BATTLE ARENA */
        ) : (battleRequest?.active || battleRequest?.wait || battleRequest?.forceSwitch) ? (
          <ArenaErrorBoundary>
            <BattleArenaView 
              actionLog={actionLog}
              battleRequest={battleRequest}
              battleState={battleState}
              isWait={isWait}
              isBusy={isBusy}
              selectedAction={selectedAction}
              menuLevel={menuLevel}
              forceSwitch={forceSwitch}
              setMenuLevel={setMenuLevel}
              handleAction={handleAction}
              getSpriteAnimClass={getSpriteAnimClass}
            />
          </ArenaErrorBoundary>
        ) : (          <div className="flex-1 flex items-center justify-center bg-gray-900">
            <span className="text-white/50 italic animate-pulse">Iniciando el encuentro...</span>
          </div>
        )}
      </div>
    </div>
  );
}
