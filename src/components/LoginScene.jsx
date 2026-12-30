import { useState } from 'react'
import Icon from './Icon.jsx'
import exirLogo from '../assets/exir-logo.png'
import Plate from './Plate.jsx'
import './LoginScene.css'

/**
 * Login illustration: an Exir trailer on the motorway past Tehran; every stop it passes gets recorded.
 * The stage is 1400 x 900 units. Moving layers hold the same drawing twice and slide by exactly one copy, so the loop has no seam.
 */
const W = 1400
const range = (n) => Array.from({ length: n }, (_, i) => i)

// x, width, height
const FAR = [[0, 70, 120], [78, 48, 176], [134, 92, 98], [238, 56, 150], [300, 84, 112], [396, 44, 196], [448, 96, 130], [556, 62, 166], [630, 110, 104], [752, 50, 188], [810, 78, 126], [900, 60, 158], [972, 104, 96], [1088, 46, 204], [1142, 88, 134], [1242, 58, 170], [1310, 84, 110]]
// x, width, height, facade: 'v' vertical fins, 'h' floor bands
const NEAR = [[20, 84, 196, 'h'], [116, 62, 262, 'v'], [190, 104, 150, 'h'], [742, 72, 226, 'v'], [826, 110, 160, 'h'], [1094, 66, 248, 'h'], [1172, 98, 176, 'v'], [1282, 76, 212, 'h']]
const STOPS = [130, 830]

const Twice = ({ children }) => <>{children}<g transform={`translate(${W})`}>{children}</g></>
const Layer = ({ name, children }) => (
  <svg className={`sc-layer ${name}`} viewBox={`0 0 ${W * 2} 900`} aria-hidden="true"><Twice>{children}</Twice></svg>
)

function Office({ x, w, h, facade }) {
  const side = Math.round(w * 0.2)
  const lines = facade === 'v'
    ? range(Math.floor((w - side - 8) / 9)).map((i) => `M${side + 10 + i * 9} 14V${h}`)
    : range(Math.floor((h - 20) / 13)).map((i) => `M${side + 8} ${18 + i * 13}H${w - 8}`)
  return (
    <g transform={`translate(${x} ${700 - h})`}>
      <path className="sc-b1" d={`M0 0h${w}v${h}H0z`} />
      <path className="sc-b2" d={`M0 0h${side}v${h}H0z`} />
      <path className={facade === 'v' ? 'sc-fin' : 'sc-floor'} d={lines.join('')} />
      <path className="sc-b2" d={`M${w * 0.5}-8h${w * 0.26}v8H${w * 0.5}z`} />
    </g>
  )
}

function City() {
  return (
    <Layer name="sc-city">
      {NEAR.map(([x, w, h, facade]) => <Office key={x} {...{ x, w, h, facade }} />)}

      {/* Azadi Tower */}
      <g transform="translate(404 700)">
        <path className="sc-mark" d="M-84 0C-52-42-37-84-33-136V-160H33V-136C37-84 52-42 84 0H43C39-50 22-84 0-90-22-84-39-50-43 0z" />
        <path className="sc-cut" d="M-22-152v36M-11-152v42M0-152v44M11-152v42M22-152v36M-34-126H34" />
      </g>

      {/* Exir head office */}
      <g transform="translate(540 700)">
        <path className="sc-b1" d="M0-232H168V0H0z" />
        <path className="sc-b2" d="M0-232H30V0H0z" />
        <path className="sc-floor" d={range(11).map((i) => `M38 ${-158 + i * 13}H160`).join('')} />
        <path className="sc-sign" d="M38-224H160V-172H38z" />
        <image href={exirLogo} x="45" y="-218" width="112" height="40" />
        <path className="sc-b2" d="M76-16H122V0H76z" />
      </g>

      {/* Milad Tower */}
      <g transform="translate(1012 700)">
        <path className="sc-mark" d="M-12 0-6-300H6L12 0zM-28-318-18-288H18L28-318 22-332H-22zM-12-332-8-348H8L12-332zM-2.500-348-1-424H1L2.500-348z" />
        <path className="sc-cut" d="M-25-311H25M-22-303H22" />
      </g>
      <path className="sc-b2" d={`M0 696h${W}v24H0z`} />
    </Layer>
  )
}

function Verge() {
  return (
    <Layer name="sc-verge">
      <path className="sc-bank" d={`M0 712h${W}v50H0z`} />
      {range(20).map((i) => <path key={i} className="sc-tree" d={`M${i * 70 + 35} 660c8 14 10 28 8 40-1 8-15 8-16 0-2-12 0-26 8-40zM${i * 70 + 33.500} 704h3v10h-3z`} />)}
      <path className="sc-hedge" d={`M0 712h${W}v10H0z`} />
    </Layer>
  )
}

function Road() {
  return (
    <div className="sc-layer sc-road">
      <svg viewBox={`0 0 ${W * 2} 900`} aria-hidden="true">
        <path className="sc-tar" d={`M0 748h${W * 2}v112H0z`} />
        <path className="sc-edge" d={`M0 756h${W * 2}M0 850h${W * 2}`} />
        <path className="sc-front" d={`M0 860h${W * 2}v40H0z`} />
        <Twice>
          <path className="sc-post" d={range(20).map((i) => `M${i * 70 + 20} 730v18`).join('')} />
          <path className="sc-rail" d={`M0 732h${W}`} />
          {range(10).map((i) => <rect key={i} className="sc-dash" x={i * 140 + 20} y="812" width="70" height="4" />)}
        </Twice>
      </svg>
      {[0, 1].flatMap((copy) => STOPS.map((x, i) => (
        <svg key={`${copy}${i}`} className={`sc-stop at${copy}${i}`} viewBox="0 0 60 208" aria-hidden="true" style={{ left: `${((x + copy * W) / (W * 2)) * 100}%` }}>
          <path className="sc-pole" d="M30 50v156" />
          <g className="sc-todo"><circle cx="30" cy="28" r="20" /><circle className="sc-core" cx="30" cy="28" r="7" /></g>
          <g className="sc-done"><circle cx="30" cy="28" r="20" /><path d="M21 28.500l6.500 6.500 12-13" /></g>
        </svg>
      )))}
    </div>
  )
}

const Wheel = ({ x }) => (
  <g transform={`translate(${x} 178)`}>
    <circle className="sc-tyre" r="20" />
    <g className="sc-spin">
      <circle className="sc-rim" r="12" />
      <path className="sc-bolt" d="M0-8v3M0 5v3M-8 0h3M5 0h3M-5.700-5.700l2.100 2.100M3.600 3.600l2.100 2.100M-5.700 5.700l2.100-2.100M3.600-3.600l2.100-2.100" />
    </g>
    <circle className="sc-hub" r="3.500" />
  </g>
)

function Truck() {
  return (
    <div className="sc-truck">
      <div className="sc-label"><Plate serial="IR77-345A12" width={150} /></div>
      <svg viewBox="0 0 670 204" aria-hidden="true">
        <ellipse className="sc-under" cx="340" cy="198" rx="322" ry="5" />
        <path className="sc-beam" d="M20 150-210 138V198L20 160z" />
        <g className="sc-body">
          {/* trailer */}
          <path className="sc-frame" d="M150 150H656v10H150z" />
          <path className="sc-skirt" d="M282 152H506v26H290z" />
          <path className="sc-frame" d="M236 158h7v24h-7zM232 180h15v4h-15zM648 158h6v16h-6z" />
          <path className="sc-box" d="M166 20H658v130H166z" />
          <path className="sc-rib" d="M166 25.500H658M166 144.500H658" />
          <path className="sc-stripe" d="M166 128H658v6H166z" />
          <image href={exirLogo} x="292" y="36" width="223" height="80" />
          <path className="sc-tail" d="M654 136h4v9h-4z" />
          {/* tractor */}
          <path className="sc-frame" d="M22 152H190v12H22z" />
          <path className="sc-frame" d="M136 62h16v90h-16z" />
          <path className="sc-cab" d="M20 156V106L31 62Q34 51 46 49L62 28Q66 22 75 22H140V156z" />
          <path className="sc-cab2" d="M20 132H140V156H20z" />
          <path className="sc-glass" d="M35 62H46V98H26zM54 60H98V96H54z" />
          <path className="sc-seam" d="M50 56V130H102V56M88 104H97M108 40V130" />
          <path className="sc-frame" d="M40 64h7v24h-7zM18 148H36v14H24q-6 0-6-6z" />
          <path className="sc-lamp" d="M20 136H32L30 144H20z" />
          <path className="sc-arch" d="M38 160a26 26 0 0 1 52 0z" />
          <path className="sc-frame" d="M96 158h40v16H100q-4 0-4-4zM98 16h18v6H98z" />
          <g className="sc-waves"><path d="M99 11a11 11 0 0 1 16 0" /><path d="M93 5a19.500 19.500 0 0 1 28 0" /></g>
        </g>
        {[64, 168, 536, 582, 628].map((x) => <Wheel key={x} x={x} />)}
      </svg>
    </div>
  )
}

export default function LoginScene({ go }) {
  const [paused, setPaused] = useState(false)
  return (
    <section className={`scene${paused ? ' paused' : ''}${go ? ' go' : ''}`} aria-label="تریلی اکسیر ارتباط از کنار تهران می‌گذرد و توقف‌هایش ثبت می‌شود">
      <div className="sc-stage">
        <svg className="sc-layer sc-sky" viewBox={`0 0 ${W} 900`} aria-hidden="true">
          <path className="sc-m1" d="M0 500 90 470 170 486 270 432 350 446 440 396 510 404 590 340 640 318 700 268 722 262 744 270 800 322 850 344 920 400 990 392 1080 436 1160 418 1250 462 1330 446 1400 476V720H0z" />
          <path className="sc-snow" d="M640 318 700 268 722 262 744 270 800 322 778 326 762 312 748 334 728 316 710 340 690 318 668 334z" />
          <path className="sc-m2" d="M0 566 110 520 190 540 300 478 370 506 470 470 560 524 660 496 760 540 870 486 950 512 1050 462 1150 520 1240 494 1330 532 1400 514V740H0z" />
          <path className="sc-m3" d="M0 620 140 584 260 606 400 562 540 604 680 580 820 612 980 566 1120 604 1270 572 1400 600V740H0z" />
        </svg>
        <Layer name="sc-far"><path className="sc-haze" d={FAR.map(([x, w, h]) => `M${x} ${700 - h}h${w}V710h${-w}z`).join('')} /></Layer>
        <City /><Verge /><Road /><Truck />
      </div>
      <button className="sc-pause" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'پخش حرکت تصویر' : 'توقف حرکت تصویر'} title={paused ? 'پخش حرکت' : 'توقف حرکت'}>
        <Icon name={paused ? 'play' : 'pause'} size={16} weight="fill" />
      </button>
    </section>
  )
}
