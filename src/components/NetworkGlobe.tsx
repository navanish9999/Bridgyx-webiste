import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Zap 
} from 'lucide-react';
import * as THREE from 'three';

// Define Hub Interfaces
interface GlobalHub {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'global';
  sectors: string[];
  activeInitiatives: number;
  tradeFlow: string;
}

interface IndiaHub {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'india';
  role: string;
  details: string;
  sectors: string[];
}

// Global Hubs data with precise coordinates (Gold Diamond ◆)
const globalHubs: GlobalHub[] = [
  { id: 'london', name: 'London', lat: 51.5, lng: -0.1, type: 'global', sectors: ['FinTech', 'Regulatory', 'SaaS'], activeInitiatives: 2, tradeFlow: 'High Velocity' },
  { id: 'dubai', name: 'Dubai', lat: 25.2, lng: 55.2, type: 'global', sectors: ['Logistics', 'Infrastructure', 'FinTech'], activeInitiatives: 1, tradeFlow: 'Steady' },
  { id: 'singapore', name: 'Singapore', lat: 1.3, lng: 103.8, type: 'global', sectors: ['Enterprise SaaS', 'B2B Fintech', 'MedTech'], activeInitiatives: 2, tradeFlow: 'Early Stage' },
  { id: 'seoul', name: 'Seoul', lat: 37.5, lng: 127.0, type: 'global', sectors: ['Medical Devices', 'Premium Beauty', 'Automotive'], activeInitiatives: 3, tradeFlow: 'High Velocity' },
  { id: 'toronto', name: 'Toronto', lat: 43.6, lng: -79.4, type: 'global', sectors: ['Digital Health', 'AI & Automation'], activeInitiatives: 2, tradeFlow: 'Active Contracts' },
  { id: 'berlin', name: 'Berlin', lat: 52.5, lng: 13.4, type: 'global', sectors: ['HealthTech', 'GreenTech', 'Logistics'], activeInitiatives: 1, tradeFlow: 'Steady' },
  { id: 'paris', name: 'Paris', lat: 48.8, lng: 2.3, type: 'global', sectors: ['Cosmetics', 'Luxury Supply', 'Retail'], activeInitiatives: 2, tradeFlow: 'Scaling' },
  { id: 'newyork', name: 'New York', lat: 40.7, lng: -74.0, type: 'global', sectors: ['Finance', 'AdTech', 'Media'], activeInitiatives: 3, tradeFlow: 'High Velocity' },
  { id: 'tokyo', name: 'Tokyo', lat: 35.6, lng: 139.6, type: 'global', sectors: ['Robotics', 'Precision Hardware', 'Pharma'], activeInitiatives: 2, tradeFlow: 'High Velocity' },
  { id: 'saopaulo', name: 'São Paulo', lat: -23.5505, lng: -46.6333, type: 'global', sectors: ['AgriTech', 'Logistics Platforms'], activeInitiatives: 1, tradeFlow: 'Scaling' }
];

// India Hubs data with precise coordinates (Blue Circle ●)
const indiaHubs: IndiaHub[] = [
  { id: 'mumbai', name: 'Mumbai HQ', lat: 19.0760, lng: 72.8777, type: 'india', role: 'National Commercial Headquarters', details: 'Bandra Kurla Complex (BKC) center coordinating regulatory clearance, commercial pricing, and distributor audits across India.', sectors: ['Regulatory Liaison', 'Management', 'Finance'] },
  { id: 'delhi', name: 'Delhi Office', lat: 28.6139, lng: 77.2090, type: 'india', role: 'Regulatory & Government Affairs', details: 'Strategic liaison unit situated close to central regulatory authorities to speed up CDSCO approvals and certifications.', sectors: ['Government Affairs', 'CDSCO Approvals'] },
  { id: 'bengaluru', name: 'Bengaluru Office', lat: 12.9716, lng: 77.5946, type: 'india', role: 'SaaS & Digital Health Hub', details: 'On-ground hub serving software compliance, enterprise contracts, and direct liaison with South India healthcare chains.', sectors: ['Digital Health', 'Enterprise SaaS'] },
  { id: 'chennai', name: 'Chennai Office', lat: 13.0827, lng: 80.2707, type: 'india', role: 'Industrial & Auto Components Unit', details: 'Handling engineering contracts, component supply chains, and on-site distribution inspections for hardware partners.', sectors: ['Industrial Supply', 'Auto Components'] },
  { id: 'hyderabad', name: 'Hyderabad Office', lat: 17.3850, lng: 78.4867, type: 'india', role: 'MedTech & Pharma Cluster', details: 'Serving bulk medical device procurements, clinical trial center audits, and specialized cold chain distributor relations.', sectors: ['Medical Devices', 'Pharma Logistics'] }
];

// Utility to convert Lat/Lng to 3D Cartesian coordinates on a sphere
const convertLatLngToVector3 = (lat: number, lng: number, radius: number): THREE.Vector3 => {
  const latRad = (lat * Math.PI) / 180;
  const lonRad = (lng * Math.PI) / 180;

  const x = radius * Math.cos(latRad) * Math.sin(lonRad);
  const y = radius * Math.sin(latRad);
  const z = radius * Math.cos(latRad) * Math.cos(lonRad);

  return new THREE.Vector3(x, y, z);
};

export default function NetworkGlobe() {
  // Navigation & interaction states
  const [activeGlobal, setActiveGlobal] = useState<GlobalHub | null>(null);
  const [activeIndia, setActiveIndia] = useState<IndiaHub | null>(null);
  const [hoveredHub, setHoveredHub] = useState<{ name: string; type: 'global' | 'india' } | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeGlobalIdRef = useRef<string | null>(null);
  const activeIndiaIdRef = useRef<string | null>(null);

  // WebGL animation interaction references
  const targetRotationYRef = useRef<number>(1.6);
  const targetRotationXRef = useRef<number>(0.25);
  const targetZoomRef = useRef<number>(11);
  const isAutoSpinRef = useRef<boolean>(true);

  // Sync state refs for real-time WebGL access
  useEffect(() => {
    activeGlobalIdRef.current = activeGlobal?.id || null;
  }, [activeGlobal]);

  useEffect(() => {
    activeIndiaIdRef.current = activeIndia?.id || null;
  }, [activeIndia]);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // WebGL Renderer with optimized settings
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? Math.min(window.devicePixelRatio, 1.25) : Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 3, targetZoomRef.current);
    camera.lookAt(0, 0, 0);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x4a90d9, 0.5);
    dirLight2.position.set(-5, -5, -5);
    scene.add(dirLight2);

    // Main rotating globe group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Initialize rotation orientation
    globeGroup.rotation.x = targetRotationXRef.current;
    globeGroup.rotation.y = targetRotationYRef.current;

    const sphereRadius = 3.6;

    // Ocean sphere with dark ocean color (#1a2744)
    const sphereGeom = new THREE.SphereGeometry(sphereRadius, isMobile ? 32 : 64, isMobile ? 32 : 64);
    const sphereMat = new THREE.MeshPhongMaterial({
      color: 0x1a2744,
      transparent: false,
      shininess: 40,
      specular: 0x2e4272
    });
    const sphereMesh = new THREE.Mesh(sphereGeom, sphereMat);
    globeGroup.add(sphereMesh);

    // Soft glowing atmosphere helper
    const atmosphereGeom = new THREE.SphereGeometry(sphereRadius * 1.015, 32, 32);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0x4a90d9,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeom, atmosphereMat);
    globeGroup.add(atmosphereMesh);

    // --- GEOJSON COUNTRY BORDERS LOADER ---
    const bordersGroup = new THREE.Group();
    globeGroup.add(bordersGroup);

    const borderMaterial = new THREE.LineBasicMaterial({
      color: 0xDFBE5D, // Brighter gold country borders
      transparent: true,
      opacity: 0.88,
      linewidth: 1.2
    });

    const borderGeometriesToDispose: THREE.BufferGeometry[] = [];

    // Fetch and draw GeoJSON borders dynamically
    fetch('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson')
      .then(response => {
        if (!response.ok) throw new Error('Failed to load GeoJSON');
        return response.json();
      })
      .then(geojson => {
        geojson.features.forEach((feature: any) => {
          const { geometry } = feature;
          if (!geometry) return;

          const drawRing = (coordinates: number[][]) => {
            const points: THREE.Vector3[] = [];
            coordinates.forEach(([lng, lat]) => {
              // Convert coordinate points to vector positions slightly offset from sea level to avoid z-fighting
              const position = convertLatLngToVector3(lat, lng, sphereRadius + 0.015);
              points.push(position);
            });

            if (points.length < 2) return;
            const geom = new THREE.BufferGeometry().setFromPoints(points);
            borderGeometriesToDispose.push(geom);
            const line = new THREE.Line(geom, borderMaterial);
            bordersGroup.add(line);
          };

          if (geometry.type === 'Polygon') {
            geometry.coordinates.forEach((ring: number[][]) => {
              drawRing(ring);
            });
          } else if (geometry.type === 'MultiPolygon') {
            geometry.coordinates.forEach((polygon: number[][][]) => {
              polygon.forEach((ring: number[][]) => {
                drawRing(ring);
              });
            });
          }
        });
      })
      .catch(error => {
        console.error('GeoJSON Border Load Error:', error);
        // Resilient Fallback: Simple beautiful elegant coordinate grid lines on failure
        const fallbackGeom = new THREE.BufferGeometry();
        const positions: number[] = [];
        for (let lat = -80; lat <= 80; lat += 10) {
          for (let lng = -180; lng <= 180; lng += 5) {
            const pos = convertLatLngToVector3(lat, lng, sphereRadius + 0.01);
            positions.push(pos.x, pos.y, pos.z);
          }
        }
        fallbackGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        const fallbackMat = new THREE.PointsMaterial({ color: 0xC9A84C, size: 0.02, transparent: true, opacity: 0.4 });
        const fallbackDots = new THREE.Points(fallbackGeom, fallbackMat);
        bordersGroup.add(fallbackDots);
        borderGeometriesToDispose.push(fallbackGeom);
      });

    // --- MARKERS GENERATION ---
    interface InteractiveMesh {
      hubId: string;
      mesh: THREE.Mesh;
      type: 'global' | 'india';
      name: string;
    }
    const interactiveMeshes: InteractiveMesh[] = [];

    // 1. Global Hubs (Gold Diamond ◆ Shape -> THREE.OctahedronGeometry)
    globalHubs.forEach((hub) => {
      const pos = convertLatLngToVector3(hub.lat, hub.lng, sphereRadius + 0.05);
      
      const geom = new THREE.OctahedronGeometry(0.12, 0); // Octahedron is a perfect 3D Diamond
      const mat = new THREE.MeshPhongMaterial({
        color: 0xC9A84C, // Gold Accent
        transparent: true,
        opacity: 0.9,
        shininess: 80,
        emissive: 0x4d3910
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.copy(pos);
      // Align the diamond to stand upright
      mesh.rotation.set(Math.random() * 0.1, Math.random() * 0.1, Math.random() * 0.1);
      mesh.userData = { hubId: hub.id, type: 'global', name: hub.name };
      
      globeGroup.add(mesh);
      interactiveMeshes.push({ hubId: hub.id, mesh, type: 'global', name: hub.name });

      // Add elegant gold pulse ring
      const ringGeom = new THREE.RingGeometry(0.14, 0.22, 16);
      ringGeom.lookAt(pos);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xC9A84C,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.copy(pos.clone().multiplyScalar(1.002));
      globeGroup.add(ringMesh);
      
      mesh.userData.ring = ringMesh;
    });

    // 2. India Hubs (Blue Circle ● Shape -> THREE.SphereGeometry)
    indiaHubs.forEach((hub) => {
      const pos = convertLatLngToVector3(hub.lat, hub.lng, sphereRadius + 0.05);

      const isMumbai = hub.id === 'mumbai';
      const geom = new THREE.SphereGeometry(isMumbai ? 0.11 : 0.08, 16, 16);
      const mat = new THREE.MeshPhongMaterial({
        color: 0x4A90D9, // Blue Accent
        transparent: true,
        opacity: 0.95,
        shininess: 80,
        emissive: 0x112b4d
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.copy(pos);
      mesh.userData = { hubId: hub.id, type: 'india', name: hub.name };

      globeGroup.add(mesh);
      interactiveMeshes.push({ hubId: hub.id, mesh, type: 'india', name: hub.name });

      // Add glowing blue pulse ring
      const ringGeom = new THREE.RingGeometry(isMumbai ? 0.16 : 0.12, isMumbai ? 0.28 : 0.2, 16);
      ringGeom.lookAt(pos);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x4A90D9,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.copy(pos.clone().multiplyScalar(1.002));
      globeGroup.add(ringMesh);

      mesh.userData.ring = ringMesh;
    });

    // --- CORRIDOR & NETWORK CONNECTION ARCS ---
    // Central Anchor: Delhi Office (lat: 28.6139, lng: 77.2090)
    const delhiPos = convertLatLngToVector3(28.6139, 77.2090, sphereRadius + 0.05);
    const mumbaiPos = convertLatLngToVector3(19.0760, 72.8777, sphereRadius + 0.05);
    const connectionLines: { hubId: string; material: THREE.LineBasicMaterial; type: 'global' | 'india' }[] = [];
 
    interface ArcTracer {
      curve: THREE.QuadraticBezierCurve3;
      mesh: THREE.Mesh;
      progress: number;
      speed: number;
    }
    const tracers: ArcTracer[] = [];
 
    // International Arcs (Global Hubs -> Delhi Anchor)
    globalHubs.forEach((hub) => {
      const startPos = convertLatLngToVector3(hub.lat, hub.lng, sphereRadius + 0.05);
      const endPos = delhiPos.clone();
 
      // Calculate a highly vaulted 3D great-circle arc
      const dist = startPos.distanceTo(endPos);
      const midPoint = new THREE.Vector3().addVectors(startPos, endPos).normalize();
      const vaultFactor = 1.0 + (dist * 0.12); // Vault proportional to geodesic distance
      midPoint.multiplyScalar(sphereRadius * vaultFactor);
 
      const curve = new THREE.QuadraticBezierCurve3(startPos, midPoint, endPos);
      const curvePoints = curve.getPoints(isMobile ? 24 : 48);
      const curveGeom = new THREE.BufferGeometry().setFromPoints(curvePoints);
 
      const curveMat = new THREE.LineBasicMaterial({
        color: 0xC9A84C, // Gold pathways
        transparent: true,
        opacity: 0.5, // requested opacity 0.5
        linewidth: 1.2
      });
      const curveLine = new THREE.Line(curveGeom, curveMat);
      globeGroup.add(curveLine);
      connectionLines.push({ hubId: hub.id, material: curveMat, type: 'global' });
 
      // Create a stream of 3 pulsing data/tracer nodes along each arc with staggered timing
      for (let i = 0; i < 3; i++) {
        const tracerGeom = new THREE.SphereGeometry(0.04, 8, 8);
        const tracerMat = new THREE.MeshBasicMaterial({
          color: 0xC9A84C,
          transparent: true,
          opacity: 0.9
        });
        const tracerMesh = new THREE.Mesh(tracerGeom, tracerMat);
        tracerMesh.position.copy(startPos);
        globeGroup.add(tracerMesh);
 
        tracers.push({
          curve,
          mesh: tracerMesh,
          progress: (0.33 * i) + Math.random() * 0.12, // staggered phases
          speed: 0.003 + Math.random() * 0.003
        });
      }
    });
 
    // Domestic Arcs (Mumbai HQ -> Delhi, Bengaluru, Chennai, Hyderabad)
    indiaHubs.forEach((hub) => {
      if (hub.id === 'mumbai') return; // skip self-connection
 
      const startPos = mumbaiPos.clone();
      const endPos = convertLatLngToVector3(hub.lat, hub.lng, sphereRadius + 0.05);
 
      const dist = startPos.distanceTo(endPos);
      const midPoint = new THREE.Vector3().addVectors(startPos, endPos).normalize();
      const vaultFactor = 1.0 + (dist * 0.08); // lower vault for domestic/regional paths
      midPoint.multiplyScalar(sphereRadius * vaultFactor);
 
      const curve = new THREE.QuadraticBezierCurve3(startPos, midPoint, endPos);
      const curvePoints = curve.getPoints(18);
      const curveGeom = new THREE.BufferGeometry().setFromPoints(curvePoints);
 
      const curveMat = new THREE.LineBasicMaterial({
        color: 0x4A90D9, // Blue regional pathways
        transparent: true,
        opacity: 0.4,
        linewidth: 1.0
      });
      const curveLine = new THREE.Line(curveGeom, curveMat);
      globeGroup.add(curveLine);
      connectionLines.push({ hubId: hub.id, material: curveMat, type: 'india' });
 
      // Create a stream of 2 pulsing nodes along each domestic arc
      for (let i = 0; i < 2; i++) {
        const tracerGeom = new THREE.SphereGeometry(0.03, 6, 6);
        const tracerMat = new THREE.MeshBasicMaterial({
          color: 0x4A90D9,
          transparent: true,
          opacity: 0.85
        });
        const tracerMesh = new THREE.Mesh(tracerGeom, tracerMat);
        tracerMesh.position.copy(startPos);
        globeGroup.add(tracerMesh);
 
        tracers.push({
          curve,
          mesh: tracerMesh,
          progress: (0.5 * i) + Math.random() * 0.1, // staggered phases
          speed: 0.006 + Math.random() * 0.004
        });
      }
    });

    // --- RAYCASTING, HOVER TOOLTIP, AND MANUAL GESTURE ROTATION ---
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let isMouseOverCanvas = false;

    let isDragging = false;
    let previousCoords = { x: 0, y: 0 };
    let dragDistance = 0;
    
    let kineticVelocityY = 0;
    let kineticVelocityX = 0;

    let initialTouchDistance = 0;
    const getTouchDistance = (touches: TouchList) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.sqrt(dx * dx + dy * dy);
    };

    const getEventCoords = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e) {
        if (e.touches.length > 0) {
          return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        } else if (e.changedTouches.length > 0) {
          return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
        }
      }
      return { x: (e as MouseEvent).clientX, y: (e as MouseEvent).clientY };
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e && e.touches.length === 2) {
        initialTouchDistance = getTouchDistance(e.touches);
        return;
      }
      const coords = getEventCoords(e);
      isDragging = true;
      previousCoords = { ...coords };
      dragDistance = 0;
      isMouseOverCanvas = true;
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e && e.touches.length === 2) {
        const currentDistance = getTouchDistance(e.touches);
        if (initialTouchDistance > 0) {
          const deltaDistance = currentDistance - initialTouchDistance;
          // Zoom in if pinch is widening (deltaDistance > 0), zoom out if pinch is narrowing
          const zoomFactor = -deltaDistance * 0.015;
          targetZoomRef.current = Math.max(5.5, Math.min(16.5, targetZoomRef.current + zoomFactor));
          initialTouchDistance = currentDistance;
        }
        if (e.cancelable) e.preventDefault();
        return;
      }

      const coords = getEventCoords(e);
      const rect = renderer.domElement.getBoundingClientRect();

      // Normalize coordinates for raycasting
      mouse.x = ((coords.x - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((coords.y - rect.top) / rect.height) * 2 + 1;
      isMouseOverCanvas = true;

      // Update Tooltip Client Location
      setTooltipPos({
        x: coords.x - rect.left,
        y: coords.y - rect.top
      });

      if (isDragging) {
        const dX = coords.x - previousCoords.x;
        const dY = coords.y - previousCoords.y;

        dragDistance += Math.abs(dX) + Math.abs(dY);

        // Adjust target rotations
        targetRotationYRef.current += dX * 0.0055;
        targetRotationXRef.current += dY * 0.0055;
        targetRotationXRef.current = Math.max(-1.2, Math.min(1.2, targetRotationXRef.current));

        kineticVelocityY = dX * 0.0015;
        kineticVelocityX = dY * 0.0015;

        previousCoords = { ...coords };

        if (e.cancelable) {
          e.preventDefault();
        }
      }
    };

    const handlePointerUp = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e && e.touches.length === 2) {
        initialTouchDistance = 0;
        return;
      }
      if (!isDragging) return;
      isDragging = false;

      // Click threshold check
      if (dragDistance < 8) {
        raycaster.setFromCamera(mouse, camera);
        const intersections = raycaster.intersectObjects(interactiveMeshes.map(h => h.mesh));
        if (intersections.length > 0) {
          const hitMesh = intersections[0].object as THREE.Mesh;
          const { hubId, type } = hitMesh.userData;

          if (type === 'global') {
            const match = globalHubs.find(h => h.id === hubId);
            if (match) {
              setActiveGlobal(prev => prev?.id === match.id ? null : match);
              setActiveIndia(null);
            }
          } else if (type === 'india') {
            const match = indiaHubs.find(h => h.id === hubId);
            if (match) {
              setActiveIndia(prev => prev?.id === match.id ? null : match);
              setActiveGlobal(null);
            }
          }
        }
      }
    };

    const handlePointerLeave = () => {
      isDragging = false;
      isMouseOverCanvas = false;
      setHoveredHub(null);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      // Zoom factor: scrolling up (deltaY < 0) zooms in (decreases camera.z)
      const zoomFactor = e.deltaY * 0.005;
      targetZoomRef.current = Math.max(5.5, Math.min(16.5, targetZoomRef.current + zoomFactor));
    };

     const el = canvasRef.current;
    el.addEventListener('mousedown', handlePointerDown);
    el.addEventListener('mousemove', handlePointerMove);
    el.addEventListener('mouseup', handlePointerUp);
    el.addEventListener('mouseleave', handlePointerLeave);
    el.addEventListener('wheel', handleWheel, { passive: false });

    el.addEventListener('touchstart', handlePointerDown, { passive: false });
    el.addEventListener('touchmove', handlePointerMove, { passive: false });
    el.addEventListener('touchend', handlePointerUp, { passive: false });
    el.addEventListener('touchcancel', handlePointerUp, { passive: false });


    // --- ANIMATION FRAME LOOP ---
    let animationId: number;
    const clock = new THREE.Clock();
    let pulseTime = 0;

    const tick = () => {
      animationId = requestAnimationFrame(tick);
      const delta = clock.getDelta();
      pulseTime += delta;

      // Handle continuous auto-spin or user gesture momentum decay
      if (!isDragging) {
        if (isAutoSpinRef.current) {
          targetRotationYRef.current += 0.025 * delta;
        }
        kineticVelocityX *= 0.92;
        kineticVelocityY *= 0.92;
        targetRotationYRef.current += kineticVelocityY;
        targetRotationXRef.current += kineticVelocityX;
      }

      // Smooth camera and globe transitions
      globeGroup.rotation.y += (targetRotationYRef.current - globeGroup.rotation.y) * 0.12;
      globeGroup.rotation.x += (targetRotationXRef.current - globeGroup.rotation.x) * 0.12;
      camera.position.z += (targetZoomRef.current - camera.position.z) * 0.12;

      // Animate flowing tracer dots along pathways
      tracers.forEach(tracer => {
        tracer.progress += tracer.speed;
        if (tracer.progress > 1) tracer.progress = 0;
        const p = tracer.curve.getPointAt(tracer.progress);
        tracer.mesh.position.copy(p);
      });

      // Animate rotating diamond scale slightly for breathing visual depth
      interactiveMeshes.forEach(item => {
        const { type, mesh } = item;
        const isSelected = type === 'global' 
          ? activeGlobalIdRef.current === item.hubId 
          : activeIndiaIdRef.current === item.hubId;
        
        // Spin diamonds slightly over time
        if (type === 'global') {
          mesh.rotation.y += 0.015;
          mesh.rotation.x += 0.005;
        }

        const baseScale = isSelected ? 1.5 : 1.0;
        const scaleFreq = type === 'global' ? 4.0 : 3.0;
        const pulse = 1 + Math.sin(pulseTime * scaleFreq + (item.hubId === 'mumbai' ? 1.5 : 0)) * 0.15;
        mesh.scale.setScalar(baseScale * pulse);

        // Update corresponding ring meshes
        if (mesh.userData.ring) {
          const ringMesh = mesh.userData.ring;
          const rPulse = 1 + (pulseTime * 1.5) % 1.5;
          ringMesh.scale.setScalar(rPulse);
          ringMesh.material.opacity = 0.5 * (1 - (pulseTime * 1.5 % 1.5) / 1.5);
        }
      });

      // Raycast for Hover Tooltips (when mouse is active and not dragging)
      if (isMouseOverCanvas && !isDragging) {
        raycaster.setFromCamera(mouse, camera);
        const hoverIntersects = raycaster.intersectObjects(interactiveMeshes.map(h => h.mesh));
        if (hoverIntersects.length > 0) {
          const hitMesh = hoverIntersects[0].object as THREE.Mesh;
          const { hubId, type, name } = hitMesh.userData;
          setHoveredHub({ name, type });
        } else {
          setHoveredHub(null);
        }
      }

      // Sync Line Highlight strengths based on selections
      connectionLines.forEach((line) => {
        const isGlobalSelected = activeGlobalIdRef.current && activeGlobalIdRef.current === line.hubId;
        const isIndiaSelected = activeIndiaIdRef.current && activeIndiaIdRef.current === line.hubId;
        const isSelected = isGlobalSelected || isIndiaSelected;

        line.material.opacity = isSelected ? 0.9 : 0.25;
        line.material.color.setHex(isSelected 
          ? (line.type === 'global' ? 0xF59E0B : 0x0EA5E9) 
          : (line.type === 'global' ? 0xC9A84C : 0x4A90D9)
        );
      });

      renderer.render(scene, camera);
    };

    tick();

    // Resize Observer
    const ro = new ResizeObserver((entries) => {
      if (!entries.length) return;
      const { width: w, height: h } = entries[0].contentRect;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(containerRef.current);

    // Clean up
    return () => {
      cancelAnimationFrame(animationId);
      ro.disconnect();
      if (el) {
        el.removeEventListener('mousedown', handlePointerDown);
        el.removeEventListener('mousemove', handlePointerMove);
        el.removeEventListener('mouseup', handlePointerUp);
        el.removeEventListener('mouseleave', handlePointerLeave);
        el.removeEventListener('wheel', handleWheel);
        el.removeEventListener('touchstart', handlePointerDown);
        el.removeEventListener('touchmove', handlePointerMove);
        el.removeEventListener('touchend', handlePointerUp);
        el.removeEventListener('touchcancel', handlePointerUp);
      }

      // Geometries & materials disposal
      sphereGeom.dispose();
      sphereMat.dispose();
      atmosphereGeom.dispose();
      atmosphereMat.dispose();
      borderMaterial.dispose();
      
      borderGeometriesToDispose.forEach(geom => geom.dispose());

      interactiveMeshes.forEach(item => {
        item.mesh.geometry.dispose();
        (item.mesh.material as THREE.Material).dispose();
        if (item.mesh.userData.ring) {
          item.mesh.userData.ring.geometry.dispose();
          (item.mesh.userData.ring.material as THREE.Material).dispose();
        }
      });

      tracers.forEach(tracer => {
        tracer.mesh.geometry.dispose();
        (tracer.mesh.material as THREE.Material).dispose();
      });

      connectionLines.forEach(line => {
        line.material.dispose();
      });

      renderer.dispose();
    };
  }, []);

  return (
    <div id="dynamic-connection-panel" className="relative w-full max-w-2xl mx-auto bg-white rounded-3xl border border-slate-100 p-6 md:p-8 executive-shadow overflow-hidden">
      
      {/* 3D WebGL Globe Stage Container with deep dark background (#0a0e1a) */}
      <div 
        ref={containerRef}
        id="webgl-globe-stage" 
        className="relative w-full h-[340px] md:h-[420px] bg-[#0a0e1a] rounded-2xl border border-slate-800/80 overflow-hidden cursor-grab active:cursor-grabbing select-none"
        style={{ touchAction: 'none' }}
      >
        {/* Subtle grid background accent */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', 
          backgroundSize: '24px 24px' 
        }}></div>

        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full"
        />

        {/* --- HOVER TOOLTIP ELEMENT --- */}
        <AnimatePresence>
          {hoveredHub && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
              className="absolute pointer-events-none z-30 bg-slate-900/95 backdrop-blur-md text-white border border-slate-700/80 px-2.5 py-1.5 rounded-lg shadow-xl flex items-center gap-1.5"
              style={{ 
                left: tooltipPos.x + 15, 
                top: tooltipPos.y + 15 
              }}
            >
              <span className={`w-2 h-2 rounded-full ${hoveredHub.type === 'global' ? 'bg-[#C9A84C]' : 'bg-[#4A90D9]'}`} />
              <span className="text-[10px] font-mono tracking-wider font-semibold uppercase">{hoveredHub.name}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- DETAIL INFO PANEL BELOW --- */}
      <div id="globe-detail-card" className="mt-4 min-h-[90px] relative">
        <AnimatePresence mode="wait">
          {activeGlobal ? (
            <motion.div
              key={activeGlobal.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-slate-900 text-white rounded-2xl p-5 border border-[#C9A84C]/20 shadow-lg relative overflow-hidden text-left"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A84C]/10 rounded-full blur-xl pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-x-2">
                    <span className="text-[#C9A84C] text-[10px] font-bold tracking-wider uppercase">INTERNATIONAL MARKET</span>
                    <span className="px-2 py-0.5 bg-white/10 text-white text-[9px] font-mono tracking-widest rounded uppercase">
                      {activeGlobal.tradeFlow}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-bold tracking-tight text-white mt-1">
                    {activeGlobal.name} → India Corridor
                  </h4>
                </div>
                <div className="text-left md:text-right flex items-center md:flex-col gap-x-3 md:gap-x-0">
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">ACTIVE INITIATIVES</span>
                  <span className="text-base font-mono font-bold text-[#C9A84C] mt-0.5 flex items-center gap-x-1">
                    <Zap className="w-3.5 h-3.5" /> {activeGlobal.activeInitiatives}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                <div>
                  <span className="font-semibold block text-slate-400 mb-1 uppercase tracking-wider text-[9px]">TARGET SECTORS</span>
                  <div className="flex flex-wrap gap-1">
                    {activeGlobal.sectors.map((sec, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white/5 rounded text-[10px] font-medium text-slate-200">
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="font-semibold block text-slate-400 mb-1 uppercase tracking-wider text-[9px]">BRIDGYX ENTRY ROUTE</span>
                  <span className="text-slate-200 leading-relaxed block text-[11px]">
                    Direct corporate representation desk facilitating local distributor channels, CDSCO/regulatory pathways, and dedicated BD management.
                  </span>
                </div>
              </div>
            </motion.div>
          ) : activeIndia ? (
            <motion.div
              key={activeIndia.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-slate-900 text-white rounded-2xl p-5 border border-[#4A90D9]/20 shadow-lg relative overflow-hidden text-left"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#4A90D9]/10 rounded-full blur-xl pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-x-2">
                    <span className="text-[#4A90D9] text-[10px] font-bold tracking-wider uppercase">LOCAL OPERATIONAL FOOTPRINT</span>
                    <span className="px-2 py-0.5 bg-[#4A90D9]/20 text-sky-200 text-[9px] font-mono tracking-widest rounded uppercase">
                      ACTIVE HUB
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-bold tracking-tight text-white mt-1">
                    BRIDGYX {activeIndia.name}
                  </h4>
                </div>
                <div className="text-left md:text-right flex items-center md:flex-col gap-x-3 md:gap-x-0">
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">UNIT FUNCTION</span>
                  <span className="text-xs font-mono font-bold text-[#4A90D9] mt-0.5 flex items-center gap-x-1">
                    <Shield className="w-3.5 h-3.5 text-[#4A90D9]" /> {activeIndia.role}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                <div>
                  <span className="font-semibold block text-slate-400 mb-1 uppercase tracking-wider text-[9px]">FOCUS SECTORS &amp; CAPABILITIES</span>
                  <div className="flex flex-wrap gap-1">
                    {activeIndia.sectors.map((sec, i) => (
                      <span key={i} className="px-2 py-0.5 bg-[#4A90D9]/10 rounded text-[10px] font-medium text-sky-300">
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="font-semibold block text-slate-400 mb-1 uppercase tracking-wider text-[9px]">REGIONAL EXECUTION DETAILS</span>
                  <span className="text-slate-200 leading-relaxed block text-[11px]">
                    {activeIndia.details}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex items-center gap-x-4 text-left"
            >
              <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0 text-amber-500">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans text-xs font-bold text-navy-900 uppercase tracking-wider">Secure On-Ground Representation Desk</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  We maintain warm operational connections with regulatory bodies, premium retail distributor channels, tier-1 software entities, and industrial manufacturers in India, acting as a trusted direct executive proxy for your company.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
