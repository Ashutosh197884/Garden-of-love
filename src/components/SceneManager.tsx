"use client";
import { SceneProvider } from '../context/SceneContext';
import { AudioProvider } from '../context/AudioContext';
import { SkyLayer } from './layers/SkyLayer';
import { EnvironmentLayer } from './layers/EnvironmentLayer';
import { FloraLayer } from './layers/FloraLayer';
import { FaunaLayer } from './layers/FaunaLayer';
import { LightLayer } from './layers/LightLayer';
import { UILayer } from './layers/UILayer';

export function SceneManager() {
  return (
    <AudioProvider>
      <SceneProvider>
        <div style={{ position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column' }}>
          <SkyLayer />
          <EnvironmentLayer />
          <FloraLayer />
          <FaunaLayer />
          <LightLayer />
          <UILayer />
        </div>
      </SceneProvider>
    </AudioProvider>
  );
}
