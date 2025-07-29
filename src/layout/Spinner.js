import React from 'react';

const Spinner = () => {
  const dotFlashingKeyframes = `
    @keyframes dotFlashing {
      0% {
        opacity: 1;
      }
      50%,
      100% {
        opacity: 0.3;
      }
    }
  `;

  const dotContainerStyle = {
    position: 'relative',
    width: '60px',
    height: '20px',
    margin: '0 auto',
  };

  const dotStyle = {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: '#333',
    position: 'absolute',
    animation: 'dotFlashing 1s infinite linear',
  };

  const dot1Style = {
    ...dotStyle,
    left: '0',
    animationDelay: '0s',
  };

  const dot2Style = {
    ...dotStyle,
    left: '20px',
    animationDelay: '0.2s',
  };

  const dot3Style = {
    ...dotStyle,
    left: '40px',
    animationDelay: '0.4s',
  };

  const loadingOverlayStyle = {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const loadingTextStyle = {
    marginTop: '10px',
    color: '#333',
    fontSize: '16px',
    fontWeight: 'bold',
  };

  return (
    <div style={loadingOverlayStyle}>
      <style>{dotFlashingKeyframes}</style>
      <div style={dotContainerStyle}>
        <div style={dot1Style}></div>
        <div style={dot2Style}></div>
        <div style={dot3Style}></div>
      </div>
      <div style={loadingTextStyle}>Uploading file, Please  be Patient...</div>
    </div>
  );
};

export default Spinner;
