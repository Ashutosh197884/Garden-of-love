import { Landing } from '../ui/Landing';
import { Envelope } from '../ui/Envelope';
import { Envelope2 } from '../ui/Envelope2';
import { Letter } from '../ui/Letter';
import { Letter2 } from '../ui/Letter2';
import { Ending } from '../ui/Ending';

export function UILayer() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, pointerEvents: 'none' }}>
      <Landing />
      <Envelope />
      <Letter />
      <Envelope2 />
      <Letter2 />
      <Ending />
    </div>
  );
}
