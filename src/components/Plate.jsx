import { Component } from 'react'
import './Plate.css'

export default class Plate extends Component {
  renderVals() {
    const T = {"f": ["الف", "#ee161f", "#ffffff"], "b": ["ب", "#ffffff", "#000000"], "j": ["ج", "#ffffff", "#000000"], "d": ["د", "#ffffff", "#000000"], "s": ["س", "#ffffff", "#000000"], "c": ["ص", "#ffffff", "#000000"], "t": ["ط", "#ffffff", "#000000"], "q": ["ق", "#ffffff", "#000000"], "l": ["ل", "#ffffff", "#000000"], "m": ["م", "#ffffff", "#000000"], "n": ["ن", "#ffffff", "#000000"], "v": ["و", "#ffffff", "#000000"], "h": ["هـ", "#ffffff", "#000000"], "y": ["ی", "#ffffff", "#000000"], "H": ["ژ", "#ffffff", "#000000"], "T": ["ت", "#ffca0b", "#000000"], "A": ["ع", "#ffca0b", "#000000"], "P": ["پ", "#005224", "#ffffff"], "C": ["ث", "#005224", "#ffffff"], "M": ["ش", "#cfa260", "#000000"], "Z": ["ز", "#0079c1", "#ffffff"], "F": ["ف", "#0079c1", "#ffffff"], "K": ["ک", "#ffca0b", "#000000"], "G": ["گ", "#ffffff", "#000000"], "D": ["D", "#00a2e8", "#000000"], "S": ["S", "#00a2e8", "#000000"]};
    const fa = (s) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
    const w = +(this.props.width || 175), m = /^(\w{2})(\d{2})-(\d{3})(\w)(\d{2})(?:-(\d{4}))?$/.exec(this.props.serial === undefined ? 'IR77-345A12' : this.props.serial);
    const size = { w: w + 'px', fs: (w / 19.2).toFixed(2) + 'px' };
    if (!m || !T[m[4]]) return { ...size, bg: '#ffffff', ink: '#000000', label: 'پلاک نامشخص', city: '--', cs: '1.44em', ex: '', n3: '---', l: '؟', ls: '1em', n2: '--', taxi: false };
    const [l, bg, ink] = T[m[4]], ex = m[6] ? fa(m[6].slice(0, 2) + '/' + m[6].slice(2)) : '';
    return { ...size, bg, ink, l, ls: l.length > 2 ? '.72em' : '1em', taxi: m[4] === 'T', city: fa(m[2]), n3: fa(m[3]), n2: fa(m[5]), ex, cs: ex ? '1.2em' : '1.6em', label: 'پلاک ' + fa(m[5]) + ' ' + l + ' ' + fa(m[3]) + ' ایران ' + fa(m[2]) };
  }

  render() {
    const v = this.renderVals()
    return (
      <div style={this.props.style}>
        <div className="ip" dir="rtl" role="img" aria-label={v.label} style={{ width: v.w, fontSize: v.fs, background: v.bg, color: v.ink }}>
          <div className="ct">
            <svg viewBox="0 0 16.167 3.664" fill="currentColor" aria-hidden="true" style={{ width: '3.2em', height: '.73em', flex: 'none', display: 'block' }}>
              <path d="M-3223.412-2468.545h-.955v-3.664h.955Z" transform="translate(3239.58 2472.21)" />
              <path d="M-3223.412-2468.545h-.955v-3.664h.955Z" transform="translate(3231.002 2472.21)" />
              <path d="M-3223.412-2471.392h-.955v-.817h.955Z" transform="translate(3226.851 2473.437)" />
              <path d="M-3223.412-2471.392h-.955v-.817h.955Z" transform="translate(3237.623 2475.054)" />
              <path d="M-3223.412-2471.392h-.955v-.817h.955Z" transform="translate(3235.713 2475.057)" />
              <path d="M-3230.345-2468.2h-.955v-2.185h4.664v-.522h.955v1.477h-4.664Z" transform="translate(3239.892 2471.857)" />
              <path d="M-3232.92-2467.552h-5.924v-2.435h.955v1.48h4.014v-1.48h.955Z" transform="translate(3238.844 2471.213)" />
            </svg>
            <span style={{ flex: 1, display: 'flex', alignItems: 'center', fontSize: v.cs }}>{v.city}</span>
            {v.ex && (
              <span style={{ borderTop: `1px solid ${v.ink}`, fontSize: '.9em', padding: '.15em .2em .25em' }}>{v.ex}</span>
            )}
          </div>
          <div className="nm">
            <span>{v.n3}</span>
            <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.1em' }}>
              {v.taxi && (
                <span style={{ font: '400 .36em/1 sans-serif' }}>TAXI</span>
              )}
              <span style={{ fontSize: v.ls }}>{v.l}</span>
            </span>
            <span>{v.n2}</span>
          </div>
          <div className="bl" dir="ltr">
            <svg viewBox="0 0 14 8" aria-hidden="true" style={{ width: '100%', display: 'block' }}>
              <path fill="#FFF" d="M0 0h14v8H0z" />
              <path fill="#239F40" d="M0 0h14v2.670H0z" />
              <path fill="#DA0000" d="M0 5.330h14V8H0z" />
              <circle cx="7" cy="4" r=".9" fill="#DA0000" />
            </svg>
            <span style={{ font: '600 .43em/1.4 Vazirmatn, Tahoma, sans-serif' }}>I.R.<br />IRAN</span>
          </div>
        </div>
      </div>
    )
  }
}
