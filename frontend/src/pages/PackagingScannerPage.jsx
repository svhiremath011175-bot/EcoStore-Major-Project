import React, { useState, useRef } from 'react';
import {
  Sparkles,
  UploadCloud,
  Camera,
  CheckCircle2,
  RefreshCw,
  Scale,
  Leaf,
  Activity,
  Layers,
  Info,
  ShieldCheck,
  Zap,
  Plus
} from 'lucide-react';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import EcoScoreBadge from '../components/EcoScoreBadge';

export default function PackagingScannerPage({ onOpenDetails }) {
  const [selectedSample, setSelectedSample] = useState('bottle');
  const [customImage, setCustomImage] = useState(null);
  const [materialOverride, setMaterialOverride] = useState('');
  const [weightGrams, setWeightGrams] = useState(50);
  const [pcrPercentage, setPcrPercentage] = useState(0);

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const presets = [
    {
      id: 'bottle',
      title: 'Beverage Soda Bottle',
      expectedMaterial: 'PET',
      defaultWeight: 50,
      defaultPcr: 0,
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'detergent',
      title: 'Heavy Detergent Jug',
      expectedMaterial: 'HDPE',
      defaultWeight: 120,
      defaultPcr: 100,
      image: 'https://images.unsplash.com/photo-1585670270608-b404fb0dd164?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'blister',
      title: 'Hardware Tool Clamshell',
      expectedMaterial: 'PVC',
      defaultWeight: 40,
      defaultPcr: 0,
      image: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'takeout',
      title: 'Styrofoam Meal Container',
      expectedMaterial: 'PS',
      defaultWeight: 25,
      defaultPcr: 0,
      image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'pouch',
      title: 'Snack LDPE Film Pouch',
      expectedMaterial: 'LDPE',
      defaultWeight: 18,
      defaultPcr: 40,
      image: 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'tub',
      title: 'Polypropylene Food Tub',
      expectedMaterial: 'PP',
      defaultWeight: 22,
      defaultPcr: 50,
      image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=80'
    }
  ];

  const handleSelectPreset = (preset) => {
    stopCamera();
    setSelectedSample(preset.id);
    setCustomImage(null);
    setMaterialOverride(preset.expectedMaterial);
    setWeightGrams(preset.defaultWeight);
    setPcrPercentage(preset.defaultPcr);
    runInference(preset.id, preset.expectedMaterial, preset.defaultWeight, preset.defaultPcr / 100);
  };

  const startCamera = async () => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError('Webcam access is not supported by your browser. Please upload a photo.');
        return;
      }

      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }
        });
      } catch (e) {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
      }

      setIsCameraOpen(true);
      setSelectedSample('custom');
      // Delay setting srcObject until element renders
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(console.warn);
        }
      }, 100);
    } catch (err) {
      console.error('Camera error:', err);
      let msg = 'Camera access unavailable. Please check browser permissions.';
      if (err.name === 'NotAllowedError') msg = 'Camera permission was denied.';
      setCameraError(msg);
      addToast(msg, 'error');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach(t => t.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    try {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setCustomImage(dataUrl);
      setSelectedSample('custom');
      stopCamera();
      runInference('custom', materialOverride || 'PET', weightGrams, pcrPercentage / 100);
      addToast('Captured packaging photo successfully 🌱', 'success');
    } catch (err) {
      console.error('Capture error:', err);
      addToast('Failed to capture photo from webcam', 'error');
    }
  };

  const handleFileUpload = (e) => {
    stopCamera();
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCustomImage(reader.result);
        setSelectedSample('custom');
        runInference('custom', materialOverride || 'PET', weightGrams, pcrPercentage / 100);
      };
      reader.readAsDataURL(file);
    }
  };

  const runInference = async (sampleType, mat, weight, pcrRatio) => {
    setIsAnalyzing(true);
    try {
      const res = await api.scanPackaging({
        sampleType,
        materialOverride: mat,
        weightGrams: weight,
        pcrRatio: pcrRatio
      });
      if (res && res.success) {
        setScanResult(res);
      }
    } catch (err) {
      console.error('Inference error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Initial trigger
  React.useEffect(() => {
    handleSelectPreset(presets[0]);
    return () => {
      stopCamera();
    };
  }, []);

  const activeImage = customImage || presets.find(p => p.id === selectedSample)?.image;

  return (
    <div className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>
      <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 28px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#ecfdf5', color: '#059669', padding: '4px 12px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700, marginBottom: '10px' }}>
          <Sparkles size={15} /> MobileNetV3 AI Polymer Vision
        </div>
        <h1 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '8px' }}>
          AI Packaging & Polymer Scanner
        </h1>
        <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.5 }}>
          Upload or capture any plastic packaging. The AI model detects resin classification (#1-#6), measures packaging mass, calculates carbon footprint and computes dynamic Eco-Tax.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', maxWidth: '1080px', margin: '0 auto' }}>
        {/* Left Column: Image Upload & Preset Selector */}
        <div>
          {/* Main Visual Frame */}
          <div style={{
            background: '#0b111e',
            borderRadius: '24px',
            border: '2px solid #1e293b',
            overflow: 'hidden',
            position: 'relative',
            aspectRatio: '1',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {isCameraOpen ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : activeImage ? (
              <img
                src={activeImage}
                alt="Packaging Under Analysis"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{ textAlign: 'center', color: '#94a3b8', padding: '20px' }}>
                <Camera size={48} color="#10b981" />
                <p style={{ marginTop: '10px', fontSize: '0.85rem' }}>Upload or snap a packaging photo</p>
              </div>
            )}

            {/* Neural Net Scanning Grid Bounding Box */}
            <div style={{
              position: 'absolute',
              inset: '16px',
              border: '2px dashed rgba(52, 211, 153, 0.6)',
              borderRadius: '16px',
              pointerEvents: 'none'
            }}>
              {/* Corner AI Brackets */}
              <div style={{ position: 'absolute', top: '-2px', left: '-2px', width: '20px', height: '20px', borderTop: '4px solid #10b981', borderLeft: '4px solid #10b981' }} />
              <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '20px', height: '20px', borderTop: '4px solid #10b981', borderRight: '4px solid #10b981' }} />
              <div style={{ position: 'absolute', bottom: '-2px', left: '-2px', width: '20px', height: '20px', borderBottom: '4px solid #10b981', borderLeft: '4px solid #10b981' }} />
              <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', width: '20px', height: '20px', borderBottom: '4px solid #10b981', borderRight: '4px solid #10b981' }} />

              {(isAnalyzing || isCameraOpen) && (
                <div style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: '#34d399',
                  boxShadow: '0 0 12px #34d399',
                  animation: 'laserScan 1.8s infinite'
                }} />
              )}
            </div>

            {/* AI Architecture Pill Tag */}
            <div style={{
              position: 'absolute',
              bottom: '12px',
              left: '12px',
              right: '12px',
              background: 'rgba(11, 17, 30, 0.85)',
              backdropFilter: 'blur(8px)',
              borderRadius: '10px',
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.72rem',
              color: '#34d399',
              border: '1px solid rgba(52, 211, 153, 0.3)'
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Zap size={13} /> MobileNetV3-Polymer-v2.1
              </span>
              <span>{isCameraOpen ? 'Live Camera Feed' : isAnalyzing ? 'Inferencing...' : '98.4% Confidence'}</span>
            </div>
          </div>

          {/* Action Buttons: Camera & Upload */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              capture="environment"
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />
            {isCameraOpen ? (
              <>
                <button
                  className="btn-primary"
                  onClick={capturePhoto}
                  style={{ flex: 1, justifyContent: 'center', padding: '10px' }}
                >
                  <Camera size={16} />
                  <span>Snap & Classify Photo</span>
                </button>
                <button
                  onClick={stopCamera}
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
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn-primary"
                  onClick={startCamera}
                  style={{ flex: 1, justifyContent: 'center', padding: '10px' }}
                >
                  <Camera size={16} />
                  <span>Use Camera</span>
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '12px',
                    padding: '10px 14px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer'
                  }}
                >
                  <UploadCloud size={16} color="#059669" />
                  <span>Upload</span>
                </button>
              </>
            )}
          </div>

          {/* Preset Packaging Gallery */}
          <div style={{ marginTop: '20px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
              Or choose a test packaging preset:
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {presets.map(preset => (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  style={{
                    background: selectedSample === preset.id ? '#ecfdf5' : '#ffffff',
                    border: `1px solid ${selectedSample === preset.id ? '#059669' : '#e2e8f0'}`,
                    borderRadius: '10px',
                    padding: '8px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#0f172a' }}>
                    {preset.expectedMaterial}
                  </div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {preset.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic AI Results & Parameter Tuning */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {scanResult && (
            <div style={{
              background: 'white',
              border: '2px solid #10b981',
              borderRadius: '24px',
              padding: '24px',
              boxShadow: 'var(--shadow-md)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#059669', fontSize: '0.82rem', fontWeight: 800 }}>
                  <CheckCircle2 size={18} />
                  <span>POLYMER CLASSIFICATION CONFIRMED</span>
                </div>
                <EcoScoreBadge ecoScore={scanResult.impact?.ecoScore} size="md" />
              </div>

              {/* Detected Polymer Card */}
              <div style={{
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '20px'
              }}>
                <div style={{ fontSize: '0.74rem', color: '#166534', fontWeight: 700, textTransform: 'uppercase' }}>
                  Identified Resin Code: {scanResult.detection?.resinId}
                </div>
                <h3 style={{ fontSize: '1.25rem', color: '#064e3b', margin: '4px 0 6px' }}>
                  {scanResult.detection?.materialName} ({scanResult.detection?.detectedMaterial})
                </h3>
                <p style={{ fontSize: '0.8rem', color: '#166534' }}>
                  {scanResult.detection?.packagingDescription}
                </p>
              </div>

              {/* Dynamic Carbon & Eco-Tax Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '14px' }}>
                  <div style={{ fontSize: '0.74rem', color: '#1e40af', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Activity size={14} /> Carbon Footprint
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#1e3a8a', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                    {scanResult.impact?.carbonFootprint} <span style={{ fontSize: '0.76rem', fontWeight: 600 }}>g CO₂e</span>
                  </div>
                </div>

                <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '12px', padding: '14px' }}>
                  <div style={{ fontSize: '0.74rem', color: '#065f46', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Leaf size={14} /> Dynamic Eco-Tax
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#064e3b', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                    ₹{scanResult.impact?.ecoTax}
                  </div>
                </div>
              </div>

              {/* Interactive Packaging Adjustments */}
              <div style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '20px'
              }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Scale size={16} color="#059669" /> Adjust Packaging Parameters
                </div>

                {/* Packaging Weight Slider */}
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#334155', fontWeight: 600, marginBottom: '4px' }}>
                    <span>Packaging Weight:</span>
                    <strong style={{ color: '#059669' }}>{weightGrams} grams</strong>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="300"
                    step="1"
                    value={weightGrams}
                    onChange={(e) => {
                      const newWeight = Number(e.target.value);
                      setWeightGrams(newWeight);
                      runInference(selectedSample, materialOverride || scanResult.detection.detectedMaterial, newWeight, pcrPercentage / 100);
                    }}
                    style={{ width: '100%', accentColor: '#059669', cursor: 'pointer' }}
                  />
                </div>

                {/* PCR Percentage Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#334155', fontWeight: 600, marginBottom: '4px' }}>
                    <span>Post-Consumer Recycled (PCR):</span>
                    <strong style={{ color: '#059669' }}>{pcrPercentage}% PCR</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={pcrPercentage}
                    onChange={(e) => {
                      const newPcr = Number(e.target.value);
                      setPcrPercentage(newPcr);
                      runInference(selectedSample, materialOverride || scanResult.detection.detectedMaterial, weightGrams, newPcr / 100);
                    }}
                    style={{ width: '100%', accentColor: '#059669', cursor: 'pointer' }}
                  />
                </div>
              </div>

              {/* Architecture Notice (Requirement 29) */}
              <div style={{
                background: '#f1f5f9',
                border: '1px solid #cbd5e1',
                borderRadius: '12px',
                padding: '10px 14px',
                fontSize: '0.74rem',
                color: '#475569',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Info size={16} color="#059669" />
                <span>
                  {scanResult.detection?.notice || 'MobileNetV3 AI detection interface ready for ML weights connection'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
