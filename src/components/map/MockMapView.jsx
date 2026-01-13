// src/components/map/MockMapView.jsx
import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';

const MockMapView = () => {
  const { center, zoom, markers } = useSelector((state) => state.map);
  const canvasRef = useRef(null);

  useEffect(() => {
    drawMap();
  }, [center, zoom, markers]);

  const drawMap = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw background
    ctx.fillStyle = '#e5e3df';
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#d1cfc7';
    ctx.lineWidth = 1;
    for (let i = 0; i < width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let i = 0; i < height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    const centerX = width / 2;
    const centerY = height / 2;

    // Draw markers
    markers.forEach((marker) => {
      const offsetX = (marker.position.lng - center.lng) * 5000;
      const offsetY = (center.lat - marker.position.lat) * 5000;
      
      const x = centerX + offsetX;
      const y = centerY + offsetY;

      // Draw marker
      ctx.fillStyle = '#1890ff';
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw label
      if (marker.label) {
        ctx.fillStyle = '#000';
        ctx.font = '12px Arial';
        ctx.fillText(marker.label, x + 15, y + 5);
      }
    });

    // Draw center point
    ctx.fillStyle = '#52c41a';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 6, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw info
    ctx.fillStyle = '#666';
    ctx.font = '13px Arial';
    ctx.fillText(`Zoom: ${zoom}`, 10, height - 30);
    ctx.fillText(`Center: ${center.lat.toFixed(4)}, ${center.lng.toFixed(4)}`, 10, height - 10);
  };

  return (
    <div className="mock-map-container">
      <div className="mock-map-badge">
        Mock Map - Using Static Data
      </div>
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="mock-map-canvas"
      />
      {markers.length === 0 && (
        <div className="mock-map-empty">
          <p>Search for a place to see it on the map</p>
        </div>
      )}
    </div>
  );
};

export default MockMapView;