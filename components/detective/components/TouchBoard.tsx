import { useEffect, useRef, useState } from 'react';
import { LocateFixed, X } from 'lucide-react';
import type { Language } from '../types';
import { EVIDENCE_NODES } from '../data/portfolioData';
import { RedYarnSVG } from './RedYarnSVG';

type Point = { x: number; y: number };
type Camera = Point & { scale: number };

const board = { width: 3100, height: 2820 };
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const center = (a: Point, b: Point) => ({ x: (a.x+b.x)/2, y: (a.y+b.y)/2 });
const distance = (a: Point, b: Point) => Math.hypot(a.x-b.x, a.y-b.y);

export function TouchBoard({ lang, index, select, close }: {
  lang: Language;
  index: number;
  select: (index: number) => void;
  close: () => void;
}) {
  const fa = lang === 'fa';
  const dialog = useRef<HTMLDialogElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const suppressClick = useRef(false);
  const [camera, setCamera] = useState<Camera>({x:0,y:0,scale:.1});
  const liveCamera = useRef(camera);

  function update(next: Camera) {
    const area = surface.current;
    if (!area) return;
    const clampOffset = (offset: number, viewport: number, extent: number) =>
      clamp(offset, Math.min(20, viewport-extent-20), Math.max(viewport-extent-20, 20));
    liveCamera.current = {
      x: clampOffset(next.x, area.clientWidth, board.width*next.scale),
      y: clampOffset(next.y, area.clientHeight, board.height*next.scale),
      scale: next.scale,
    };
    setCamera(liveCamera.current);
  }

  function fit() {
    const area = surface.current;
    if (!area) return;
    const scale = Math.min((area.clientWidth-24)/board.width,(area.clientHeight-24)/board.height);
    update({x:(area.clientWidth-board.width*scale)/2,y:(area.clientHeight-board.height*scale)/2,scale});
  }

  useEffect(() => {
    dialog.current?.showModal();
    const observer = new ResizeObserver(fit);
    if (surface.current) observer.observe(surface.current);
    return () => observer.disconnect();
  }, []);

  const open = (target: number) => {
    select(target);
    close();
  };

  return <dialog ref={dialog} lang={lang} className="touch-board-dialog" dir={fa?'rtl':'ltr'}
    aria-label={fa?'گشت روی تابلو':'Explore the board'} onCancel={close}>
    <header>
      <button type="button" onClick={close} aria-label={fa?'بستن نقشه':'Close board'}><X size={20}/></button>
      <span>{fa?'با یک انگشت جابه‌جا شوید و با دو انگشت زوم کنید.':'Drag to pan. Pinch to zoom.'}</span>
      <button type="button" onClick={fit} aria-label={fa?'نمای کامل تابلو':'Fit board'}><LocateFixed size={20}/></button>
    </header>
    <div ref={surface} className="touch-board-surface bg-cork" dir="ltr"
      onPointerDown={event=>{
        if(event.button!==0) return;
        const active=pointers.current;
        if(!active.size) suppressClick.current=false;
        if(active.size>=2) return;
        const box=event.currentTarget.getBoundingClientRect();
        active.set(event.pointerId,{x:event.clientX-box.left,y:event.clientY-box.top});
        if(active.size===2) suppressClick.current=true;
        const target=event.target as Element;
        target.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event=>{
        const active=pointers.current;
        const previous=active.get(event.pointerId);
        if(!previous) return;
        const box=event.currentTarget.getBoundingClientRect();
        const next={x:event.clientX-box.left,y:event.clientY-box.top};
        if(!suppressClick.current && distance(previous,next)<6) return;
        suppressClick.current=true;
        active.set(event.pointerId,next);
        const other=[...active].find(([id])=>id!==event.pointerId)?.[1];
        const from=other?center(previous,other):previous;
        const to=other?center(next,other):next;
        const current=liveCamera.current;
        const scale=other?clamp(current.scale*distance(next,other)/Math.max(1,distance(previous,other)),.06,.9):current.scale;
        const ratio=scale/current.scale;
        update({x:to.x-(from.x-current.x)*ratio,y:to.y-(from.y-current.y)*ratio,scale});
      }}
      onLostPointerCapture={event=>{pointers.current.delete(event.pointerId);}}
      onClickCapture={event=>{if(suppressClick.current && event.detail){event.stopPropagation();event.preventDefault();}}}>
      <div className="detective-camera" style={{width:board.width,height:board.height,transform:`translate3d(${camera.x}px,${camera.y}px,0) scale(${camera.scale})`}}>
        <div className="detective-paper">
          <RedYarnSVG nodes={EVIDENCE_NODES} activeNodeIndex={index} onNodeClick={open} lang={lang}/>
          {EVIDENCE_NODES.map((node,i)=><button type="button" key={node.id} dir={fa?'rtl':'ltr'}
            className="touch-board-pin bg-aged-paper" aria-current={i===index?'location':undefined}
            style={{left:node.x,top:node.y}} onClick={()=>open(i)}>
            <span>{node.clueCode}</span>
            {node.title[lang]}
          </button>)}
        </div>
      </div>
    </div>
  </dialog>;
}
