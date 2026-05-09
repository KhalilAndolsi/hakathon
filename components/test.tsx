"use client";

import React, { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader } from '@zxing/library';

const Test = () => {
  const videoRef = useRef(null);
  const [result, setResult] = useState('');

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();
    
    // Start scanning from the default camera
    codeReader.decodeFromVideoDevice(null, videoRef.current, (result, err) => {
      if (result) {
        setResult(result.getText());
      }
      // Note: err is frequently thrown when no code is in view; usually safe to ignore
    });

    // Cleanup camera stream on unmount
    return () => {
      codeReader.reset();
    };
  }, []);

  return (
    <div>
      <video ref={videoRef} style={{ width: '100%', maxWidth: '500px' }} />
      <p>Scanned Code: {result}</p>
    </div>
  );
};

export default Test;
