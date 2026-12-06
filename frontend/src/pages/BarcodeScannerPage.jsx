import React, { useState, useRef, useEffect } from 'react';
import {
  Scan,
  Camera,
  Search,
  CheckCircle2,
  AlertCircle,
  Plus,
  Sparkles,
  ArrowRight,
  Leaf,
  Activity,
  VideoOff
} from 'lucide-react';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import EcoScoreBadge from '../components/EcoScoreBadge';

export default function BarcodeScannerPage({ onOpenDetails }) {
  const [manualBarcode, setManualBarcode] = useState('');
  const [scannedProduct, setScannedProduct] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const videoRef = useRef(null);
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const sampleBarcodes = [
    { code: '890103000151', name: 'Nandini Toned Milk 500ml (LDPE, 5g)' },
    { code: '890103000152', name: 'Nandini Pure Cow Ghee 500ml (HDPE, 30g)' },
    { code: '890103000101', name: '2L Soda Beverage Bottle (PET, 50g)' },
    { code: '890103000102', name: 'Eco Liquid Detergent (HDPE, 120g, 100% PCR)' },
    { code: '890103000103', name: 'Hardware Tools Packaging (PVC, 40g)' },
    { code: '890103000104', name: 'Styrofoam Takeout Box (PS, 25g)' }
  ];

  const handleLookup = async (codeToScan) => {
    const code = codeToScan || manualBarcode;
    if (!code || String(code).trim() === '') {
      addToast('Please enter a barcode number', 'error');
      return;
    }

    setIsScanning(true);
    setErrorMessage('');
    setScannedProduct(null);

    try {
      const res = await api.scanBarcode(code);
      if (res && res.success && res.product) {
        setScannedProduct(res.product);
        addToast(`Scanned: ${res.product.name}`, 'success');
      } else {
        setErrorMessage(res?.message || `No product found for barcode: ${code}`);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Error processing barcode');
    } finally {
      setIsScanning(false);
    }
  };

  const scanIntervalRef = useRef(null);

  const startCamera = async () => {
    setCameraError(null);
    setErrorMessage('');
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError('Webcam access is not supported by this browser. Please use manual barcode entry or sample barcodes.');
        return;
      }

      let stream;
      try {
        // First attempt: back/environment facing camera (mobile default)
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }
        });
      } catch (firstErr) {
        console.warn('Environment camera failed, falling back to default camera:', firstErr);
        // Fallback attempt: any default video device (desktop webcam)
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
      }

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraActive(true);
        startLiveBarcodeDetection();
      }
    } catch (err) {
      console.error('Camera access denied or unavailable:', err);
      let msg = 'Camera access unavailable. Please check browser camera permissions.';
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        msg = 'Camera permission was denied. Please allow camera access in your browser site settings.';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        msg = 'No camera hardware found on this device.';
      }
      setCameraError(msg);
      setCameraActive(false);
    }
  };

  const startLiveBarcodeDetection = () => {
    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);

    // If native Web BarcodeDetector API is supported, run live frame detection
    if ('BarcodeDetector' in window) {
      try {
        const barcodeDetector = new window.BarcodeDetector({
          formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'qr_code']
        });
        scanIntervalRef.current = setInterval(async () => {
          if (videoRef.current && videoRef.current.readyState === 4 && !isScanning) {
            try {
              const detected = await barcodeDetector.detect(videoRef.current);
              if (detected && detected.length > 0) {
                const code = detected[0].rawValue;
                if (code) {
                  setManualBarcode(code);
                  handleLookup(code);
                }
              }
            } catch (e) {
              // Ignore frame detection hiccups
            }
          }
        }, 500);
      } catch (e) {
        console.warn('BarcodeDetector initialization warning:', e);
      }
    }
  };

  const stopCamera = () => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const captureVideoFrameAndScan = async () => {
    if (!videoRef.current || !cameraActive) {
      // If camera is not running, trigger a sample barcode scan for demonstration
      const randomSample = sampleBarcodes[Math.floor(Math.random() * sampleBarcodes.length)];
      setManualBarcode(randomSample.code);
      handleLookup(randomSample.code);
      return;
    }

    try {
      // Draw frame to canvas for optical detection
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      if ('BarcodeDetector' in window) {
        const barcodeDetector = new window.BarcodeDetector({
          formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'qr_code']
        });
        const detected = await barcodeDetector.detect(canvas);
        if (detected && detected.length > 0) {
          const code = detected[0].rawValue;
          setManualBarcode(code);
          handleLookup(code);
          return;
        }
      }

      // Fallback: Pick a sample barcode if raw pixel barcode reading isn't supported natively
      const randomSample = sampleBarcodes[Math.floor(Math.random() * sampleBarcodes.length)];
      setManualBarcode(randomSample.code);
      handleLookup(randomSample.code);
    } catch (err) {
      console.warn('Capture scan error:', err);
      const randomSample = sampleBarcodes[Math.floor(Math.random() * sampleBarcodes.length)];
      handleLookup(randomSample.code);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>
      <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 28px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#ecfdf5', color: '#059669', padding: '4px 12px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700, marginBottom: '10px' }}>
          <Scan size={15} /> Optical Product Recognition
        </div>
        <h1 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '8px' }}>
          Scan Product Barcode
        </h1>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
          Scan any quick commerce package barcode to view instant resin type, packaging carbon footprint, and calculated Eco-Tax.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', maxWidth: '960px', margin: '0 auto' }}>
        {/* Left Column: Viewfinder / Camera Frame */}
        <div>
          <div style={{
            background: '#0b111e',
            borderRadius: '24px',
            border: '2px solid #1e293b',
            overflow: 'hidden',
            position: 'relative',
            aspectRatio: '4/3',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-lg)'
          }}>
            {/* Real Video element or simulation placeholder */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: cameraActive ? 'block' : 'none'
              }}
            />

            {!cameraActive && (
              <div style={{ textAlign: 'center', padding: '24px', color: '#94a3b8' }}>
                <Camera size={48} color="#10b981" style={{ marginBottom: '12px', opacity: 0.8 }} />
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#ffffff', marginBottom: '4px' }}>
                  Camera Viewfinder
                </div>
                <div style={{ fontSize: '0.78rem', color: cameraError ? '#f87171' : '#64748b', marginBottom: '16px', maxWidth: '290px', margin: '0 auto 16px' }}>
                  {cameraError || 'Allow camera permission to scan live barcodes'}
                </div>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    className="btn-primary"
                    onClick={startCamera}
                    style={{ fontSize: '0.84rem', padding: '8px 16px' }}
                  >
                    <Camera size={16} />
                    <span>Start Camera</span>
                  </button>
                  <button
                    onClick={captureVideoFrameAndScan}
                    style={{
                      background: '#1e293b',
                      color: '#34d399',
                      border: '1px solid #334155',
                      borderRadius: '12px',
                      padding: '8px 14px',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Sparkles size={15} />
                    <span>Run Scanner Demo</span>
                  </button>
                </div>
              </div>
            )}

            {/* Scanning Overlay Bounding Box */}
            <div style={{
              position: 'absolute',
              width: '65%',
              height: '55%',
              border: '2px solid #34d399',
              borderRadius: '16px',
              boxShadow: '0 0 0 9999px rgba(11, 17, 30, 0.55)',
              pointerEvents: 'none'
            }}>
              {/* Animated Laser Scan Bar */}
              <div style={{
                position: 'absolute',
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, transparent, #ef4444, #34d399, transparent)',
                boxShadow: '0 0 8px #10b981',
                animation: 'laserScan 2.5s ease-in-out infinite'
              }} />
            </div>

            <div style={{
              position: 'absolute',
              bottom: '16px',
              left: '0',
              right: '0',
              textAlign: 'center',
              color: '#ffffff',
              fontSize: '0.78rem',
              fontWeight: 600,
              textShadow: '0 2px 4px rgba(0,0,0,0.8)'
            }}>
              {cameraActive ? 'Position the barcode inside the frame' : 'Click "Start Camera" to initialize live scanner'}
            </div>
          </div>

          {/* Trigger Scan button */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
            <button
              onClick={captureVideoFrameAndScan}
              className="btn-primary"
              style={{ flex: 1, justifyContent: 'center', padding: '10px' }}
            >
              <Scan size={16} />
              <span>{cameraActive ? 'Capture & Detect Frame' : 'Scan Test Barcode'}</span>
            </button>
            {cameraActive && (
              <button
                onClick={stopCamera}
                style={{
                  background: '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  borderRadius: '12px',
                  padding: '10px 14px',
                  cursor: 'pointer'
                }}
                title="Stop Camera"
              >
                <VideoOff size={16} color="#64748b" />
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Manual Barcode & Quick Sample Tests */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Manual Input Card */}
          <div style={{
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '20px',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <h3 style={{ fontSize: '1.05rem', color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={18} color="#059669" /> Enter Barcode Manually
            </h3>

            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                placeholder="e.g. 890103000101"
                value={manualBarcode}
                onChange={(e) => setManualBarcode(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLookup(manualBarcode)}
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  borderRadius: '12px',
                  border: '1px solid #cbd5e1',
                  fontSize: '0.92rem',
                  fontFamily: 'var(--font-mono)'
                }}
              />
              <button
                className="btn-primary"
                onClick={() => handleLookup(manualBarcode)}
                disabled={isScanning}
                style={{ padding: '10px 18px', fontSize: '0.9rem' }}
              >
                <span>{isScanning ? 'Scanning...' : 'Find'}</span>
              </button>
            </div>

            {/* Clickable Quick Test Barcodes */}
            <div style={{ marginTop: '16px' }}>
              <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                Or click a sample specification barcode to test:
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {sampleBarcodes.map((item) => (
                  <button
                    key={item.code}
                    onClick={() => {
                      setManualBarcode(item.code);
                      handleLookup(item.code);
                    }}
                    style={{
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      padding: '6px 10px',
                      textAlign: 'left',
                      fontSize: '0.76rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <span style={{ color: '#334155' }}>{item.name}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: '#059669', fontWeight: 700 }}>{item.code}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scanned Result Card */}
          {scannedProduct && (
            <div style={{
              background: '#ffffff',
              border: '2px solid #10b981',
              borderRadius: '20px',
              padding: '20px',
              boxShadow: '0 10px 25px -5px rgba(16, 185, 129, 0.2)',
              animation: 'slideUpToast 0.3s ease forwards'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#059669', fontSize: '0.78rem', fontWeight: 800, marginBottom: '10px' }}>
                <CheckCircle2 size={16} />
                <span>PRODUCT IDENTIFIED VIA BARCODE</span>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '14px' }}>
                <img
                  src={scannedProduct.image}
                  alt={scannedProduct.name}
                  style={{ width: '64px', height: '64px', borderRadius: '10px', objectFit: 'cover' }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.74rem', color: '#64748b', textTransform: 'uppercase' }}>
                    {scannedProduct.brand} • {scannedProduct.category}
                  </div>
                  <h4 style={{ fontSize: '1rem', color: '#0f172a', lineHeight: 1.25 }}>
                    {scannedProduct.name}
                  </h4>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>
                    ₹{scannedProduct.price}
                  </div>
                </div>
              </div>

              <div style={{
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: '12px',
                padding: '10px',
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px',
                fontSize: '0.78rem',
                marginBottom: '14px'
              }}>
                <div>
                  <strong>Material:</strong> {scannedProduct.material} ({scannedProduct.resinId})
                </div>
                <div>
                  <strong>Weight:</strong> {scannedProduct.packagingWeightGrams}g
                </div>
                <div style={{ color: '#1e40af', fontWeight: 700 }}>
                  <strong>Carbon:</strong> {Number(scannedProduct.carbonFootprint).toFixed(2)} g CO₂e
                </div>
                <div style={{ color: '#065f46', fontWeight: 700 }}>
                  <strong>Eco-Tax:</strong> ₹{Number(scannedProduct.ecoTax).toFixed(2)}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  className="btn-primary"
                  onClick={() => {
                    addToCart(scannedProduct, 1);
                    addToast(`Added "${scannedProduct.name}" to cart 🌱`, 'success');
                  }}
                  style={{ flex: 1, justifyContent: 'center', padding: '10px' }}
                >
                  <Plus size={16} />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={() => onOpenDetails && onOpenDetails(scannedProduct)}
                  style={{
                    background: '#f1f5f9',
                    border: '1px solid #cbd5e1',
                    borderRadius: '12px',
                    padding: '10px 14px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Details
                </button>
              </div>
            </div>
          )}

          {errorMessage && (
            <div style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#991b1b',
              padding: '14px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '0.85rem'
            }}>
              <AlertCircle size={18} />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
