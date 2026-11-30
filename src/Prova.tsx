import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
export const Prova: React.FC<{date?: string}> = ({date = ''}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 12}});
  const y = interpolate(s, [0, 1], [200, 0]);
  const opacity = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: '#0d0d12', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <div style={{color: 'white', fontSize: 140, fontWeight: 800, fontFamily: 'sans-serif', opacity, transform: `translateY(${y}px)`}}>Prova reel</div>
      <div style={{color: '#aaa', fontSize: 70, fontFamily: 'sans-serif', opacity, marginTop: 40}}>{date}</div>
    </AbsoluteFill>
  );
};
