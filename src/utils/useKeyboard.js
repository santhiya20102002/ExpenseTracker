import {useEffect, useState} from 'react';
import {Keyboard} from 'react-native';

// Returns the current keyboard height (0 when hidden) so screens can add bottom padding.
export default function useKeyboard() {
  const [h, setH] = useState(0);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', e => setH(e.endCoordinates.height));
    const hide = Keyboard.addListener('keyboardDidHide', () => setH(0));
    return () => { show.remove(); hide.remove(); };
  }, []);
  return h;
}