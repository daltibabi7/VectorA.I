import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SITE_CONFIG } from '../config/site';

interface HeroEmblem3DProps {
  className?: string;
}

/**
 * Interactive Three.js 3D metallic V emblem wrapped with a crimson ascending ribbon,
 * framed by subtle architectural rings and drifting financial telemetry particles.
 * Gracefully falls back to the supplied original Vector AI mark if WebGL is unavailable.
 */
export function HeroEmblem3D({ className = '' }: HeroEmblem3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    // Studio reflection environment for crisp brushed-metallic highlights
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Controlled cinematic lighting (dramatic gunmetal contrast + deep crimson edge glow)
    const ambient = new THREE.AmbientLight(0x6e737c, 0.18);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf5f7fa, 1.85);
    keyLight.position.set(5, 6.5, 5);
    scene.add(keyLight);

    const silverRim = new THREE.DirectionalLight(0xffffff, 2.4);
    silverRim.position.set(-5.5, 4, -3.5);
    scene.add(silverRim);

    const topEdge = new THREE.DirectionalLight(0xd2d6de, 1.2);
    topEdge.position.set(0, 7, -4);
    scene.add(topEdge);

    const crimsonSpot = new THREE.PointLight(0xed102b, 18, 15, 1.9);
    crimsonSpot.position.set(3.2, 0.9, 2.6);
    scene.add(crimsonSpot);

    const crimsonUnder = new THREE.PointLight(0xd10b22, 11, 12, 2.0);
    crimsonUnder.position.set(-2.0, -2.6, 1.8);
    scene.add(crimsonUnder);

    const group = new THREE.Group();
    scene.add(group);

    // Rich dark brushed steel / platinum metallic V wings (high specular contrast)
    const silverMetal = new THREE.MeshStandardMaterial({
      color: 0x8b909a,
      metalness: 0.96,
      roughness: 0.2,
      envMapIntensity: 1.05,
    });

    const darkTitanium = new THREE.MeshStandardMaterial({
      color: 0x22252b,
      metalness: 0.92,
      roughness: 0.28,
      envMapIntensity: 0.9,
    });

    const crimsonMetal = new THREE.MeshPhysicalMaterial({
      color: 0xb8081e,
      emissive: 0x4a020c,
      emissiveIntensity: 0.35,
      metalness: 0.72,
      roughness: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.25,
    });

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.06,
      bevelSegments: 4,
    };

    // Left outer wing of V
    const leftOuter = new THREE.Shape();
    leftOuter.moveTo(-1.85, 1.52);
    leftOuter.lineTo(-1.02, 1.52);
    leftOuter.lineTo(0.0, -0.78);
    leftOuter.lineTo(0.0, -1.66);
    leftOuter.closePath();

    const leftOuterGeo = new THREE.ExtrudeGeometry(leftOuter, extrudeSettings);
    leftOuterGeo.center();
    const leftOuterMesh = new THREE.Mesh(leftOuterGeo, silverMetal);
    leftOuterMesh.position.set(-0.925, -0.07, 0.01);
    group.add(leftOuterMesh);

    // Left inner dark-titanium facet
    const leftInner = new THREE.Shape();
    leftInner.moveTo(-1.06, 1.15);
    leftInner.lineTo(-0.62, 1.15);
    leftInner.lineTo(0.04, -0.35);
    leftInner.lineTo(-0.08, -0.84);
    leftInner.closePath();

    const leftInnerGeo = new THREE.ExtrudeGeometry(leftInner, {
      ...extrudeSettings,
      depth: 0.28,
    });
    leftInnerGeo.center();
    const leftInnerMesh = new THREE.Mesh(leftInnerGeo, darkTitanium);
    leftInnerMesh.position.set(-0.52, 0.16, -0.04);
    group.add(leftInnerMesh);

    // Right outer wing of V
    const rightOuter = new THREE.Shape();
    rightOuter.moveTo(1.85, 1.52);
    rightOuter.lineTo(1.02, 1.52);
    rightOuter.lineTo(0.0, -0.78);
    rightOuter.lineTo(0.0, -1.66);
    rightOuter.closePath();

    const rightOuterGeo = new THREE.ExtrudeGeometry(rightOuter, extrudeSettings);
    rightOuterGeo.center();
    const rightOuterMesh = new THREE.Mesh(rightOuterGeo, silverMetal);
    rightOuterMesh.position.set(0.925, -0.07, -0.01);
    group.add(rightOuterMesh);

    // Right inner dark facet
    const rightInner = new THREE.Shape();
    rightInner.moveTo(1.05, 1.12);
    rightInner.lineTo(0.62, 1.12);
    rightInner.lineTo(-0.05, -0.35);
    rightInner.lineTo(0.08, -0.85);
    rightInner.closePath();

    const rightInnerGeo = new THREE.ExtrudeGeometry(rightInner, {
      ...extrudeSettings,
      depth: 0.28,
    });
    rightInnerGeo.center();
    const rightInnerMesh = new THREE.Mesh(rightInnerGeo, darkTitanium);
    rightInnerMesh.position.set(0.52, 0.14, -0.14);
    group.add(rightInnerMesh);

    // Sweeping crimson ascending arrow ribbon wrapping around the metallic V
    const ribbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, 0.45, -0.58),
      new THREE.Vector3(-1.55, -0.25, 0.35),
      new THREE.Vector3(-0.35, -0.72, 0.72),
      new THREE.Vector3(0.88, 0.16, 0.56),
      new THREE.Vector3(1.62, 1.15, 0.3),
      new THREE.Vector3(2.05, 1.72, 0.18),
    ]);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 64, 0.145, 14, false);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, crimsonMetal);
    ribbonMesh.scale.set(1, 0.96, 0.55);
    group.add(ribbonMesh);

    // Crisp arrow tip aligned to the tangent of the ribbon end
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(0, 0.48);
    arrowShape.lineTo(-0.34, -0.22);
    arrowShape.lineTo(0, -0.06);
    arrowShape.lineTo(0.34, -0.22);
    arrowShape.closePath();

    const arrowGeo = new THREE.ExtrudeGeometry(arrowShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    arrowGeo.center();
    const arrowMesh = new THREE.Mesh(arrowGeo, crimsonMetal);
    arrowMesh.position.set(2.14, 1.82, 0.08);
    arrowMesh.rotation.z = -0.68;
    group.add(arrowMesh);

    // Architectural framing rings (ultra-clean precision aesthetic)
    const outerRingGeo = new THREE.TorusGeometry(2.68, 0.012, 16, 128);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0xc7c9ce,
      metalness: 0.9,
      roughness: 0.3,
      transparent: true,
      opacity: 0.34,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI * 0.41;
    outerRing.rotation.y = Math.PI * 0.08;
    group.add(outerRing);

    const crimsonArcGeo = new THREE.TorusGeometry(2.42, 0.016, 12, 96, Math.PI * 1.15);
    const crimsonArcMat = new THREE.MeshBasicMaterial({
      color: 0xed102b,
      transparent: true,
      opacity: 0.65,
    });
    const crimsonArc = new THREE.Mesh(crimsonArcGeo, crimsonArcMat);
    crimsonArc.rotation.x = -Math.PI * 0.18;
    crimsonArc.rotation.z = Math.PI * 0.2;
    group.add(crimsonArc);

    // Subtle floating telemetry particles
    const particleCount = 48;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 2.6 + Math.random() * 1.65;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc7c9ce,
      size: 0.038,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();
      const targetRotY = pointer.x * 0.28 + (prefersReducedMotion ? 0 : Math.sin(t * 0.42) * 0.22);
      const targetRotX = pointer.y * 0.14 + (prefersReducedMotion ? 0 : Math.cos(t * 0.35) * 0.06);

      group.rotation.y += (targetRotY - group.rotation.y) * 0.045;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.045;
      group.position.y = prefersReducedMotion ? 0 : Math.sin(t * 0.85) * 0.12;

      if (!prefersReducedMotion) {
        outerRing.rotation.z = t * 0.08;
        crimsonArc.rotation.z = Math.PI * 0.2 + t * 0.14;
        particles.rotation.y = t * 0.03;
      }

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#ED102B]/20 blur-[90px]" />
        <img
          src={SITE_CONFIG.assets.emblemMark}
          alt="Vector AI Emblem"
          className="logo-blend relative h-64 w-64 object-contain sm:h-80 sm:w-80"
        />
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Restrained crimson architectural glow behind the 3D emblem */}
      <div className="pointer-events-none absolute h-[72%] w-[72%] rounded-full bg-[radial-gradient(circle,rgba(237,16,43,0.22)_0%,rgba(199,201,206,0.06)_45%,transparent_72%)] blur-2xl" />
      <div
        ref={containerRef}
        className="relative h-[320px] w-full max-w-[460px] sm:h-[400px] lg:h-[460px]"
        aria-label="Interactive 3D Vector AI metallic emblem"
        role="img"
      />
    </div>
  );
}
