import React from 'react';
import Svg, {Path, Circle, Rect} from 'react-native-svg';

const P = {
  filter: <Path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" />,
  fingerprint: <Path d="M12 11v3a6 6 0 0 1-1 3M8 11a4 4 0 0 1 8 0v3c0 2.5-.5 4.5-1.5 6M5 11a7 7 0 0 1 14 0v2c0 2.5-.3 4.8-1 7M8 20c.5-1.5.8-3 .8-5v-4M12 3a8 8 0 0 0-6.5 3.3M18.5 6.3A8 8 0 0 0 12 3" />,
  calendar: <><Rect x="3" y="4" width="18" height="18" rx="2" /><Path d="M16 2v4M8 2v4M3 10h18" /></>,
  edit: <Path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
  gift: <><Path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7" /><Path d="M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z" /></>,
  book: <><Path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><Path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></>,
  film: <><Rect x="2" y="2" width="20" height="20" rx="2.2" /><Path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5" /></>,
  coffee: <Path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4zM6 1v3M10 1v3M14 1v3" />,
  phone: <><Rect x="5" y="2" width="14" height="20" rx="2" /><Path d="M12 18h.01" /></>,
  plane: <Path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />,
  gym: <Path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12" />,
  car: <><Path d="M3 17V13l2-6h14l2 6v4zM3 13h18" /><Circle cx="7.5" cy="17" r="1.5" /><Circle cx="16.5" cy="17" r="1.5" /></>,
  music: <><Path d="M9 18V5l12-2v13" /><Circle cx="6" cy="18" r="3" /><Circle cx="18" cy="16" r="3" /></>,
  cart: <><Path d="M3 3h2l2.4 12h10.2l2-8H6" /><Circle cx="9" cy="20" r="1.3" /><Circle cx="17" cy="20" r="1.3" /></>,
  home: <><Path d="M3 10.5 12 3l9 7.5V21H3z" /><Path d="M9 21v-7h6v7" /></>,
  list: <Path d="M4 6h16M4 12h16M4 18h10" />,
  chart: <Path d="M5 21V10M12 21V4M19 21v-7" />,
  target: <><Circle cx="12" cy="12" r="9" /><Circle cx="12" cy="12" r="5" /><Circle cx="12" cy="12" r="1" /></>,
  settings: <><Path d="M4 6h8M16 6h4M4 12h2M10 12h10M4 18h10M18 18h2" /><Circle cx="14" cy="6" r="2" /><Circle cx="8" cy="12" r="2" /><Circle cx="16" cy="18" r="2" /></>,
  plus: <Path d="M12 5v14M5 12h14" />,
  trash: <Path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  moon: <Path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  lock: <><Rect x="5" y="11" width="14" height="10" rx="2" /><Path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  up: <Path d="M12 19V5M5 12l7-7 7 7" />,
  down: <Path d="M12 5v14M5 12l7 7 7-7" />,
  search: <><Circle cx="11" cy="11" r="7" /><Path d="m20 20-3.5-3.5" /></>,
  share: <Path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />,
  backspace: <><Path d="M21 5H8l-6 7 6 7h13z" /><Path d="m12 9 6 6M18 9l-6 6" /></>,
  receipt: <Path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />,
  info: <><Circle cx="12" cy="12" r="9" /><Path d="M12 11v6M12 7.5v.5" /></>,
  food: <Path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-3 4-3 7h3v11" />,
  travel: <><Path d="M4 16V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8zM4 11h16" /><Circle cx="8" cy="19" r="1.5" /><Circle cx="16" cy="19" r="1.5" /></>,
  shopping: <Path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2" />,
  bills: <Path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  health: <Path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" />,
  salary: <><Path d="M3 7h16a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2zM3 7l2-3h12" /><Path d="M16 13h3" /></>,
  other: <><Circle cx="6" cy="12" r="1.2" /><Circle cx="12" cy="12" r="1.2" /><Circle cx="18" cy="12" r="1.2" /></>,
};

export default function Icon({name, size = 22, color = '#000', sw = 2}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {P[name]}
    </Svg>
  );
}