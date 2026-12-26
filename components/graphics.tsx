import type { ReactNode } from 'react';

const palettes: Record<string, string[][]> = {
  kite: [['#e53935', '#ffb300', '#1e88e5', '#8e24aa'], ['#00acc1', '#f4511e', '#fdd835', '#d81b60'], ['#43a047', '#ff7043', '#3949ab', '#ffca28'], ['#ec407a', '#26c6da', '#ffa726', '#5e35b1']],
};

export function KiteArt({ seed = 0, glow = false, fancy = false, className = 'art-svg' }: { seed?: number; glow?: boolean; fancy?: boolean; className?: string }) {
  const [a, b, c, d] = palettes.kite[seed % palettes.kite.length];
  return (
    <svg className={className} viewBox="0 0 100 130" aria-hidden="true">
      {glow && <circle cx="50" cy="48" r="46" fill="#ffe082" opacity=".55" />}
      <path d="M50 4 88 46 50 94 12 46Z" fill={a} />
      <path d="M50 4 88 46H50Z" fill={b} />
      <path d="M12 46H50V94Z" fill={c} />
      <path d="M50 46H88L50 94Z" fill={d} opacity=".92" />
      {fancy && <circle cx="50" cy="46" r="11" fill="#fff" opacity=".85" />}
      {glow && [[30, 30], [72, 34], [50, 74]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.2" fill="#fff" />)}
      <path d="M50 4V94M12 46H88" stroke="#fff" strokeWidth="1.6" opacity=".85" />
      <path d="M50 94C42 104 58 110 48 120" fill="none" stroke="#2b2b2b" strokeWidth="1.6" />
      <path d="M44 106 52 109 44 112ZM54 112 46 115 54 118Z" fill={b} />
    </svg>
  );
}

export function KitArt({ className = 'art-svg' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 10 96 46 60 90 24 46Z" fill="#fff" stroke="#c8402c" strokeWidth="3" strokeDasharray="6 5" />
      <path d="M60 10V90M24 46H96" stroke="#8d6e63" strokeWidth="4" strokeLinecap="round" />
      <circle cx="98" cy="92" r="14" fill="#f28a24" /><circle cx="98" cy="92" r="6" fill="#fff" />
      <path d="M20 104 56 80M20 80 56 104" stroke="#455a64" strokeWidth="4" strokeLinecap="round" />
      <circle cx="18" cy="107" r="6" fill="none" stroke="#c8402c" strokeWidth="3" /><circle cx="18" cy="77" r="6" fill="none" stroke="#c8402c" strokeWidth="3" />
    </svg>
  );
}

export function BagArt({ className = 'art-svg' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M40 40V32a20 20 0 0 1 40 0v8" fill="none" stroke="#6d4c41" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 40h76l8 70H14Z" fill="#26a69a" />
      <path d="M22 40h76l2 14H20Z" fill="#00897b" />
      <path d="M60 62 78 80 60 98 42 80Z" fill="#ffca28" /><path d="M60 62V98M42 80H78" stroke="#fff" strokeWidth="1.8" />
    </svg>
  );
}

export function GiftArt({ className = 'art-svg' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <rect x="18" y="50" width="84" height="56" rx="6" fill="#ab47bc" />
      <rect x="12" y="38" width="96" height="20" rx="6" fill="#8e24aa" />
      <rect x="54" y="38" width="12" height="68" fill="#ffca28" />
      <path d="M60 38C46 14 22 24 40 38ZM60 38C74 14 98 24 80 38Z" fill="#ffca28" />
      <circle cx="96" cy="20" r="4" fill="#ff7043" /><circle cx="22" cy="24" r="3" fill="#26c6da" /><circle cx="104" cy="70" r="3" fill="#fff" />
    </svg>
  );
}

const sw = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
function Icon({ children, size = 24 }: { children: ReactNode; size?: number }) {
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...sw}>{children}</svg>;
}
export const IconKite = () => <Icon><path d="M12 2 19 9 12 17 5 9Z" /><path d="M12 2v15M5 9h14M12 17c-2 2 2 3 0 5" /></Icon>;
export const IconSpool = () => <Icon><ellipse cx="12" cy="5" rx="7" ry="2.5" /><ellipse cx="12" cy="19" rx="7" ry="2.5" /><path d="M5 5v14M19 5v14M8 9l8 2M8 13l8 2" /></Icon>;
export const IconBag = () => <Icon><path d="M5 8h14l1 13H4Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></Icon>;
export const IconSparkle = () => <Icon><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z" /><path d="M19 17v4M17 19h4" /></Icon>;
export const IconScissors = () => <Icon><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8.5 7.5 20 18M8.5 16.5 20 6" /></Icon>;
export const IconGift = () => <Icon><rect x="3" y="8" width="18" height="13" rx="1" /><path d="M2 8h20v4H2zM12 8v13M12 8C9 3 5 5 8 8M12 8c3-5 7-3 4 0" /></Icon>;
export const IconTruck = () => <Icon><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></Icon>;
export const IconStore = () => <Icon><path d="M3 9l2-5h14l2 5M4 9v11h16V9" /><path d="M3 9c0 2 4 2 4 0 0 2 5 2 5 0 0 2 5 2 5 0 0 2 4 2 4 0M10 20v-6h4v6" /></Icon>;
export const IconChat = () => <Icon><path d="M4 5h16v11H9l-5 4Z" /><path d="M8 9h8M8 12h5" /></Icon>;
export const IconColors = () => <Icon><circle cx="9" cy="9" r="5" /><circle cx="15" cy="9" r="5" /><circle cx="12" cy="15" r="5" /></Icon>;
export const IconCart = () => <Icon size={20}><path d="M3 4h3l2.5 11h9l2-8H7" /><circle cx="10" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /></Icon>;
export const IconHome = () => <Icon size={22}><path d="M4 11 12 4l8 7v9H4Z" /><path d="M10 20v-6h4v6" /></Icon>;
export const IconGrid = () => <Icon size={22}><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></Icon>;
export const IconPhone = () => <Icon size={22}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" /></Icon>;

export function CategoryIcon({ name }: { name: string }) {
  switch (name) {
    case 'Kite-Making Kits': return <IconScissors />;
    case 'Kite Bags': return <IconBag />;
    case 'Festival Accessories & Toys': return <IconGift />;
    case 'LED Decorative': return <IconSparkle />;
    case 'Designer & Fancy': return <IconColors />;
    default: return <IconKite />;
  }
}

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <svg className="sky-cloud sc1" width="120" height="56" viewBox="0 0 120 56"><g fill="#fff"><circle cx="35" cy="34" r="16" /><circle cx="60" cy="24" r="21" /><circle cx="86" cy="34" r="15" /><rect x="19" y="34" width="83" height="16" rx="8" /></g></svg>
      <svg className="sky-cloud sc2" width="120" height="56" viewBox="0 0 120 56"><g fill="#fff"><circle cx="35" cy="34" r="16" /><circle cx="60" cy="24" r="21" /><circle cx="86" cy="34" r="15" /><rect x="19" y="34" width="83" height="16" rx="8" /></g></svg>
      <KiteArt seed={0} className="fk k1 floaty" /><KiteArt seed={1} className="fk k2 floaty" /><KiteArt seed={2} className="fk k3 floaty" /><KiteArt seed={3} fancy className="fk k4 floaty" />
    </div>
  );
}
