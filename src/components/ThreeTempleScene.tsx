import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Sparkles, RotateCcw, Eye, Compass, Sun, Moon } from 'lucide-react';

export const ThreeTempleScene: React.FC<{ onNavigateTab?: (tab: string) => void }> = ({ onNavigateTab }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<'navagraha' | 'temple' | 'mandala'>('navagraha');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [selectedPlanetName, setSelectedPlanetName] = useState<string>('Navagraha Cosmic Center');

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0502);
    scene.fog = new THREE.FogExp2(0x0a0502, 0.015);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 18, 35);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 10;
    controls.maxDistance = 70;

    // Lighting (Studio PBR setup)
    const ambientLight = new THREE.AmbientLight(0xffedd5, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.0);
    keyLight.position.set(15, 25, 15);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0xfef3c7, 0x451a03, 1.2);
    scene.add(fillLight);

    // Composite Procedural Group: Vedic Temple & Navagraha Orrery
    const templeGroup = new THREE.Group();

    // 1. Base Altar Platform (Multi-tier composite model)
    const baseGeo1 = new THREE.CylinderGeometry(18, 20, 1.5, 32);
    const baseMat1 = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.4, metalness: 0.2 });
    const base1 = new THREE.Mesh(baseGeo1, baseMat1);
    base1.position.y = -0.75;
    templeGroup.add(base1);

    const baseGeo2 = new THREE.CylinderGeometry(14, 16, 1.2, 32);
    const baseMat2 = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.3, metalness: 0.3 });
    const base2 = new THREE.Mesh(baseGeo2, baseMat2);
    base2.position.y = 0.2;
    templeGroup.add(base2);

    // 2. Central Sanctuary Dome (Mandir Shikhara)
    const domeGeo = new THREE.SphereGeometry(5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const domeMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.2, metalness: 0.8 });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.position.y = 4.5;
    templeGroup.add(dome);

    // Temple Spire Finial (Kalash)
    const kalashGeo = new THREE.CylinderGeometry(0.2, 1.2, 2.5, 16);
    const kalashMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.9, roughness: 0.1 });
    const kalash = new THREE.Mesh(kalashGeo, kalashMat);
    kalash.position.y = 9.5;
    templeGroup.add(kalash);

    // 3. 8 Pillars around Sanctuary
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.3, metalness: 0.1 });
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 7;
      const pillarGeo = new THREE.CylinderGeometry(0.6, 0.7, 5, 16);
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(Math.cos(angle) * radius, 2.5, Math.sin(angle) * radius);
      templeGroup.add(pillar);
    }

    // 4. Navagraha Planetary Orbits & Spheres
    const planetsData = [
      { name: 'Surya (Sun)', radius: 1.2, orbitRadius: 10, color: 0xf59e0b, speed: 0.01 },
      { name: 'Chandra (Moon)', radius: 0.8, orbitRadius: 13, color: 0xe2e8f0, speed: 0.02 },
      { name: 'Mangala (Mars)', radius: 0.9, orbitRadius: 16, color: 0xef4444, speed: 0.008 },
      { name: 'Budha (Mercury)', radius: 0.7, orbitRadius: 19, color: 0x10b981, speed: 0.025 },
      { name: 'Brihaspati (Jupiter)', radius: 1.6, orbitRadius: 23, color: 0xd97706, speed: 0.005 },
      { name: 'Shukra (Venus)', radius: 1.1, orbitRadius: 27, color: 0xf43f5e, speed: 0.018 },
      { name: 'Shani (Saturn)', radius: 1.4, orbitRadius: 31, color: 0x64748b, speed: 0.003 },
      { name: 'Rahu (North Node)', radius: 0.8, orbitRadius: 35, color: 0x8b5cf6, speed: 0.002 },
      { name: 'Ketu (South Node)', radius: 0.8, orbitRadius: 39, color: 0xec4899, speed: 0.002 },
    ];

    const planetMeshes: { mesh: THREE.Mesh; orbitRadius: number; speed: number; angle: number; name: string }[] = [];

    planetsData.forEach((p) => {
      // Orbit Ring
      const orbitGeo = new THREE.RingGeometry(p.orbitRadius - 0.05, p.orbitRadius + 0.05, 64);
      const orbitMat = new THREE.MeshBasicMaterial({ color: 0x78350f, side: THREE.DoubleSide, transparent: true, opacity: 0.3 });
      const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
      orbitRing.rotation.x = Math.PI / 2;
      orbitRing.position.y = 0.01;
      scene.add(orbitRing);

      // Planet Sphere
      const pGeo = new THREE.SphereGeometry(p.radius, 32, 32);
      const pMat = new THREE.MeshStandardMaterial({
        color: p.color,
        roughness: 0.3,
        metalness: 0.4,
        emissive: p.color,
        emissiveIntensity: 0.15,
      });
      const pMesh = new THREE.Mesh(pGeo, pMat);
      scene.add(pMesh);

      planetMeshes.push({
        mesh: pMesh,
        orbitRadius: p.orbitRadius,
        speed: p.speed,
        angle: Math.random() * Math.PI * 2,
        name: p.name,
      });
    });

    scene.add(templeGroup);

    // Animation Loop (60fps)
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (autoRotate) {
        templeGroup.rotation.y += delta * 0.1;
      }

      // Rotate planets along orbits
      planetMeshes.forEach((item) => {
        item.angle += item.speed * delta * 2;
        item.mesh.position.x = Math.cos(item.angle) * item.orbitRadius;
        item.mesh.position.z = Math.sin(item.angle) * item.orbitRadius;
        item.mesh.position.y = Math.sin(item.angle * 2) * 1.5 + 2;
        item.mesh.rotation.y += delta * 0.5;
      });

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [autoRotate]);

  return (
    <div className="relative w-full h-[85vh] min-h-[550px] bg-stone-950 overflow-hidden rounded-3xl shadow-2xl border border-amber-900/40">
      {/* WebGL Canvas Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating Control Dock (Compact <= 15% footprint) */}
      <div className="absolute top-4 left-4 z-10 bg-stone-900/90 backdrop-blur-md p-4 rounded-2xl border border-amber-500/30 text-white shadow-xl max-w-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold font-vedic text-amber-200 uppercase tracking-wider">3D Vedic Temple &amp; Navagraha</h3>
          </div>
        </div>
        <p className="text-[11px] text-stone-300 leading-relaxed">
          Interactive PBR 3D celestial observatory modeled with composite temple architecture and planetary orbits.
        </p>

        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              autoRotate ? 'bg-amber-800 text-white shadow-xs' : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
            }`}
          >
            {autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
          </button>
          <button
            onClick={() => {
              if (onNavigateTab) onNavigateTab('generator');
            }}
            className="py-1.5 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold border border-amber-500/30 cursor-pointer"
          >
            Kundli Maker
          </button>
        </div>
      </div>
    </div>
  );
};
