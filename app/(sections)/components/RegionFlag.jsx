const rows = [0, 20, 40, 60, 80, 100, 120];
const geCross = 'M-2-7h4l-1.2 4.4v1.8h1.8L7-2v4L2.6.8H.8v1.8L2 7h-4l1.2-4.4V.8h-1.8L-7 2v-4l4.4 1.2h1.8v-1.8z';

export default function RegionFlag({ country }) {
  return country === 'us' ? <svg width="24" height="16" viewBox="0 0 195 130" aria-hidden="true" focusable="false" preserveAspectRatio="none">
    <rect width="195" height="130" fill="#fff" />
    {rows.map(y => <rect key={y} y={y} width="195" height="10" fill="#b31942" />)}
    <rect width="78" height="70" fill="#0a3161" />
    {Array.from({ length:9 }, (_, row) => Array.from({ length:row % 2 === 0 ? 6 : 5 }, (_, i) => <path key={row*6+i} transform={`translate(${(row % 2 === 0 ? 6.5 : 13)+i*13} ${7+row*7})`} d="m0-3 .7 2.1h2.2L1.1.4l.7 2.2L0 1.2l-1.8 1.4.7-2.2-1.8-1.3h2.2z" fill="#fff" />))}
  </svg> : <svg width="24" height="16" viewBox="0 0 60 40" aria-hidden="true" focusable="false">
    <rect width="60" height="40" fill="#fff" />
    <path d="M26 0h8v40h-8zM0 16h60v8H0z" fill="#de171f" />
    {[[13,8],[47,8],[13,32],[47,32]].map(([x,y]) => <path key={`${x},${y}`} transform={`translate(${x} ${y}) scale(.78)`} d={geCross} fill="#de171f" />)}
  </svg>;
}
