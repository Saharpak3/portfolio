import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Map, Music2 } from 'lucide-react';
import { TouchBoard } from './components/TouchBoard';
import { EVIDENCE_NODES } from './data/portfolioData';
import type { Language, ProjectEvidence } from './types';
import { RedYarnSVG } from './components/RedYarnSVG';
import { EvidenceNodeCard } from './components/EvidenceNodeCard';
import { DetectiveHUD } from './components/DetectiveHUD';
import { Minimap } from './components/Minimap';
import { CaseInspectionModal } from './components/CaseInspectionModal';
import { MagnifierLens } from './components/MagnifierLens';
import { NoirFlashlightOverlay } from './components/NoirFlashlightOverlay';
import { playPaperRustle, playPinClick, setSoundMuted } from './utils/audio';

const base = process.env.NEXT_PUBLIC_PORTFOLIO_BASE || '';
const nodes = EVIDENCE_NODES;
const bounds = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const aliases: Record<string, string> = { home:'case-file', work:'velaryn', about:'profile' };

export default function App({ lang }: { lang: Language }) {
  const fa = lang === 'fa';
  const [index, setIndex] = useState(0);
  const [viewport, setViewport] = useState({ width:window.innerWidth, height:window.innerHeight });
  const [cardHeight, setCardHeight] = useState(620);
  const [muted, setMuted] = useState(true);
  const [touchBoard, setTouchBoard] = useState(false);
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  const [roam, setRoam] = useState(false);
  const [lamp, setLamp] = useState(false);
  const [lens, setLens] = useState(false);
  const [cameraElement, setCameraElement]=useState<HTMLDivElement | null>(null);
  const [project, setProject] = useState<ProjectEvidence | null>(null);
  const closeProject=useCallback(()=>setProject(null),[]);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({x:0,y:0});
  const audio = useRef<HTMLAudioElement>(null);
  const stage = useRef<HTMLElement>(null);
  const reader = useRef<HTMLDivElement>(null);
  const caseMenu = useRef<HTMLDetailsElement>(null);
  const active = useRef<HTMLDivElement>(null);
  const wheelLock = useRef(0);
  const drag = useRef<{x:number;y:number;panX:number;panY:number} | null>(null);
  const compact = viewport.width < 1024 || viewport.height < 630;
  const current = nodes[index];
  const fit = Math.min(1, (viewport.height - 155) / Math.max(1, cardHeight));
  const scale = fit * zoom;

  const select = useCallback((target: number) => {
    if (target < 0 || target >= nodes.length) return;
    playPinClick();
    setIndex(target);
    setPan({x:0,y:0});
    history.replaceState(null, '', '#' + nodes[target].id);
    reader.current?.scrollTo({top:0,behavior:'instant'});
    if(caseMenu.current) caseMenu.current.open=false;
  }, []);
  const next = () => select(index + 1);
  const previous = () => select(index - 1);
  const changeLang = () => location.assign(base + (fa ? '/detective/en/' : '/detective/') + location.hash);
  async function toggleMusic() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) { player.pause(); return; }
    try { await player.play(); } catch { setMuted(true); }
  }
  useEffect(() => {
    if (!compact) return;
    const dismiss = (event: PointerEvent) => {
      if (caseMenu.current && !caseMenu.current.contains(event.target as Node)) caseMenu.current.open = false;
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [compact]);
  useEffect(() => {
    const sync = () => {
      const hash=location.hash.slice(1);
      const target=nodes.findIndex(node=>node.id===(aliases[hash]??hash));
      if(target>=0) setIndex(target);
    };
    const resize=()=>setViewport({width:window.innerWidth,height:window.innerHeight});
    setSoundMuted(false);
    sync();
    window.addEventListener('hashchange',sync);
    window.addEventListener('resize',resize);
    window.visualViewport?.addEventListener('resize',resize);
    return ()=>{
      window.removeEventListener('hashchange',sync);
      window.removeEventListener('resize',resize);
      window.visualViewport?.removeEventListener('resize',resize);
    };
  },[]);
  useEffect(() => {
    if (!active.current || compact) return;
    const observe = new ResizeObserver(([entry])=>setCardHeight((entry.target as HTMLElement).offsetHeight));
    observe.observe(active.current);
    const element=active.current;
    setCardHeight(element.offsetHeight);
    return ()=>observe.disconnect();
  },[index,compact]); // Measure without the camera transform.
  useEffect(() => {
    if (compact || project) return;
    let wheel=0;
    let last=0;
    const onWheel=(event:WheelEvent)=>{
      if ((event.target as Element).closest('.board-scroll,.board-hud,button,a,input,select,textarea')) return;
      if (event.ctrlKey) return;
      if (roam) {
        event.preventDefault();
        setZoom(value=>bounds(value + (event.deltaY<0?.08:-.08),.5,1.65));
        return;
      }
      const now=performance.now();
      if(now<wheelLock.current)return;
      if(now-last>140)wheel=0;
      wheel+=Math.abs(event.deltaY)>=Math.abs(event.deltaX)?event.deltaY:event.deltaX;
      last=now;
      if(Math.abs(wheel)<34)return;
      select(index+Math.sign(wheel));
      wheel=0;
      wheelLock.current=now+600;
    };
    const onKey=(event:KeyboardEvent)=>{
      if ((event.target as Element).closest('button,a,input,select,textarea') || event.ctrlKey || event.metaKey || event.altKey) return;
      const direction=['ArrowRight','ArrowDown','PageDown'].includes(event.key)?1:['ArrowLeft','ArrowUp','PageUp'].includes(event.key)?-1:0;
      if(direction){event.preventDefault();select(index+direction);}
    };
    window.addEventListener('wheel',onWheel,{passive:false});
    window.addEventListener('keydown',onKey);
    return()=>{window.removeEventListener('wheel',onWheel);window.removeEventListener('keydown',onKey);};
  },[index,compact,project,roam,select]);

  const card = (i: number) => <EvidenceNodeCard node={nodes[i]} isActive={i===index} lang={lang}
    onInspectProject={item=>{playPaperRustle();setProject(item);}} onNavigateNext={next}/>;

  return <main className={`detective-stage bg-cork ${compact?'detective-compact':'perspective-stage'}`}
    ref={stage} lang={lang} dir={fa?'rtl':'ltr'}
    onPointerMove={event=>{
      if(drag.current){setPan({x:drag.current.panX+event.clientX-drag.current.x,y:drag.current.panY+event.clientY-drag.current.y});}
    }}
    onPointerDown={event=>{
      if(!roam || compact || event.button!==0 || (event.target as Element).closest('button,a,input,select,textarea,[id^="evidence-node-"]'))return;
      drag.current={x:event.clientX,y:event.clientY,panX:pan.x,panY:pan.y};
      event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerUp={()=>{drag.current=null;}}
    onPointerCancel={()=>{drag.current=null;}}>
    {!compact && <div className="board-frame" aria-hidden="true"/>}
    <a href={base+'/detective/music-credits.txt'} className="sr-only focus:not-sr-only focus:absolute focus:z-50">
      {fa?'اعتبار موسیقی':'Music credits'}
    </a>
    <audio ref={audio} src={base+'/detective/spy-glass.mp3'} preload="none" loop
      onPlay={()=>{if(audio.current)audio.current.volume=.42;setMuted(false);}} onPause={()=>setMuted(true)} onError={()=>setMuted(true)}/>
    {compact ? <>
      <header className="board-mobile-head">
        <details ref={caseMenu} className="board-case-menu" onKeyDown={event=>{
          if(event.key==='Escape' && event.currentTarget.open){
            event.currentTarget.open=false;
            event.currentTarget.querySelector('summary')?.focus();
          }
        }}>
          <summary aria-label={`${fa?'بخش پرونده':'Case section'} · ${current.title[lang]}`}>
            <span>{current.title[lang]}</span><ChevronDown size={16} aria-hidden="true"/>
          </summary>
          <ul aria-label={fa?'پرونده‌ها':'Case files'}>
            {nodes.map((node,i)=><li key={node.id}><button type="button" aria-current={i===index?'location':undefined}
              onClick={()=>{select(i);caseMenu.current?.querySelector('summary')?.focus();}}>
              <span className="board-case-number" aria-hidden="true">{i+1}</span><span>{node.title[lang]}</span>
            </button></li>)}
          </ul>
        </details>
        <button type="button" className="board-music" onClick={toggleMusic} aria-label={fa?'موسیقی':'Music'}
          aria-pressed={!muted}><Music2 size={20} aria-hidden="true"/></button>
        <button type="button" onClick={changeLang} aria-label={fa?'English':'فارسی'}>{fa?'EN':'فا'}</button>
        <button type="button" className="touch-board-launch" onClick={()=>setTouchBoard(true)}
          aria-label={fa?'گشت روی تابلو':'Explore the board'}><Map size={21}/></button>
      </header>
      <div className="board-mobile-reader" ref={reader}>
      <div className="board-mobile-card" key={current.id}
        onPointerDown={event=>{
          if(event.pointerType==='touch' && event.isPrimary && !(event.target as Element).closest('button,a,input,select,textarea,.board-scroll')){
            swipe.current={id:event.pointerId,x:event.clientX,y:event.clientY};
          }
        }}
        onPointerCancel={()=>{swipe.current=null;}}
        onPointerUp={event=>{
          const start=swipe.current;
          swipe.current=null;
          if(!start || start.id!==event.pointerId) return;
          const dx=event.clientX-start.x;
          const dy=event.clientY-start.y;
          if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) select(index+Math.sign(dx)*(fa?1:-1));
        }}>{card(index)}</div>
      </div>
      {touchBoard && <TouchBoard lang={lang} index={index} select={select} close={()=>setTouchBoard(false)}/>}
      <nav className="board-mobile-nav" aria-label={fa?'پیمایش پرونده':'Case navigation'}>
        <button type="button" disabled={index===0} onClick={previous}>{fa?'قبلی':'Previous'}</button>
        <span dir="ltr">{index+1} / {nodes.length}</span>
        <button type="button" disabled={index===nodes.length-1} onClick={next}>{fa?'بعدی':'Next'}</button>
      </nav>
    </> : <>
      <div ref={setCameraElement} className="detective-camera board-transition" dir="ltr" style={{transform:`translate3d(${viewport.width/2-current.x*scale+pan.x}px,${viewport.height/2-current.y*scale+pan.y}px,0) scale(${scale})`}}>
        <div className="detective-paper">
          <RedYarnSVG nodes={nodes} activeNodeIndex={index} onNodeClick={select} lang={lang}/>
          {nodes.map((node,i)=><div key={node.id} ref={i===index?active:null}
            className={`board-node ${i===index?'board-node-active':''}`} style={{left:node.x,top:node.y}}
            onClick={()=>{if(i!==index)select(i);}}>
            <div inert={i!==index}>{card(i)}</div>
          </div>)}
        </div>
      </div>
      <div className="board-hud">
        <Minimap nodes={nodes} activeNodeIndex={index} cameraPos={{x:current.x,y:current.y,zoom:scale}} onSelectNode={select} lang={lang}/>
        <DetectiveHUD nodes={nodes} activeNodeIndex={index} onSelectNode={select} onNextNode={next} onPrevNode={previous}
          lang={lang} onToggleLang={changeLang} isMuted={muted} onToggleMute={toggleMusic}
          isFreeRoam={roam} onToggleFreeRoam={()=>{setRoam(!roam);setPan({x:0,y:0});setZoom(1);}}
          isNoirLamp={lamp} onToggleNoirLamp={()=>setLamp(!lamp)}
          isMagnifier={lens} onToggleMagnifier={()=>setLens(!lens)}
          onZoomIn={()=>setZoom(value=>Math.min(1.65,value+.12))}
          onZoomOut={()=>setZoom(value=>Math.max(.5,value-.12))}
          onResetView={()=>{setZoom(1);setPan({x:0,y:0});}}/>
      </div>
      <MagnifierLens enabled={lens && !project} source={cameraElement} scene={current.id}/><NoirFlashlightOverlay enabled={lamp}/>
    </>}
    <CaseInspectionModal project={project} onClose={closeProject} lang={lang}/>
  </main>;
}
