import { useCallback, useEffect, useRef } from 'react';
import { useCameraKit } from './hooks/useCameraKit';
import { createMediaStreamSource, Transform2D } from '@snap/camera-kit';

function App() {
  const { session, lenses } = useCameraKit();
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const lensId = 'a440fe30-6861-4911-9974-214a9626ae41'

  const startCameraKit = useCallback(async () => {
    const mediaStream = await navigator.mediaDevices.getUserMedia({
      video: {facingMode:'environment'},
    });

    const source = createMediaStreamSource(mediaStream, {
      transform: Transform2D.MirrorX,
    });

    session.setSource(source);
    const targetLens = lenses.find(lens => lens.id === lensId);
    if (targetLens) {
      session.applyLens(targetLens);  
    }

    session.applyLens(lenses[0]);
    session.play('live');
  }, [session, lenses]);

  useEffect(() => {
    startCameraKit();
  }, [startCameraKit]);

  useEffect(() => {
    canvasContainerRef?.current?.replaceWith(session.output.live);
  }, [session]);

  return <div ref={canvasContainerRef}></div>;
}

export default App;
