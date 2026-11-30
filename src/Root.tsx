import React from 'react';
import {Composition} from 'remotion';
import {Prova} from './Prova';
export const Root: React.FC = () => (
  <Composition id="Prova" component={Prova} durationInFrames={240} fps={30} width={1080} height={1920} />
);
