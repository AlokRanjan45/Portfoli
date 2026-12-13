import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createSoftGlowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.75)');
  gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.15)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function Scene3DBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer;
    let scene;
    let camera;
    let animationFrameId = null;
    let isVisible = true;
    const disposables = [];

    try {
      scene = new THREE.Scene();

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
      camera.position.set(0, 0, 14);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Root group that responds to pointer parallax
      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Interactive 3D Neural Geodesic Core (offset toward right on desktop)
      const coreGroup = new THREE.Group();
      coreGroup.position.set(width >= 1024 ? 3.8 : 0, width >= 1024 ? 0.2 : 1.2, -1.5);
      rootGroup.add(coreGroup);

      const outerGeo = new THREE.IcosahedronGeometry(3.1, 1);
      const outerWireMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerWireMat);
      coreGroup.add(outerMesh);
      disposables.push(outerGeo, outerWireMat);

      const innerGeo = new THREE.OctahedronGeometry(1.75, 1);
      const innerWireMat = new THREE.MeshBasicMaterial({
        color: 0x818cf8,
        wireframe: true,
        transparent: true,
        opacity: 0.24,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerWireMat);
      coreGroup.add(innerMesh);
      disposables.push(innerGeo, innerWireMat);

      // Orbiting geometric rings
      const ringGeo1 = new THREE.TorusGeometry(4.1, 0.015, 12, 96);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.22,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI / 2.6;
      ring1.rotation.y = Math.PI / 8;
      coreGroup.add(ring1);
      disposables.push(ringGeo1, ringMat1);

      const ringGeo2 = new THREE.TorusGeometry(4.85, 0.012, 12, 96);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.16,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI / 3;
      ring2.rotation.z = Math.PI / 5;
      coreGroup.add(ring2);
      disposables.push(ringGeo2, ringMat2);

      // Floating glowing nodes around the core (vertices of outer icosahedron)
      const glowTexture = createSoftGlowTexture();
      if (glowTexture) disposables.push(glowTexture);

      const vertexGeo = new THREE.BufferGeometry();
      const vertexPositions = outerGeo.attributes.position.array.slice();
      vertexGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(new Float32Array(vertexPositions), 3)
      );
      const vertexMat = new THREE.PointsMaterial({
        size: 0.28,
        map: glowTexture || undefined,
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const vertexNodes = new THREE.Points(vertexGeo, vertexMat);
      coreGroup.add(vertexNodes);
      disposables.push(vertexGeo, vertexMat);

      // Ambient 3D starfield / particle constellation
      const particleCount = width < 768 ? 140 : 280;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const palette = [
        new THREE.Color(0x22d3ee),
        new THREE.Color(0x6366f1),
        new THREE.Color(0xa855f7),
        new THREE.Color(0xe2e8f0),
      ];

      for (let i = 0; i < particleCount; i += 1) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 30;
        positions[i3 + 1] = (Math.random() - 0.5) * 18;
        positions[i3 + 2] = (Math.random() - 0.5) * 18 - 2;

        const chosen = palette[i % palette.length];
        colors[i3] = chosen.r;
        colors[i3 + 1] = chosen.g;
        colors[i3 + 2] = chosen.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.22,
        map: glowTexture || undefined,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      rootGroup.add(particles);
      disposables.push(particleGeo, particleMat);

      // Pointer & scroll tracking
      const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

      const handlePointerMove = (e) => {
        pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
      };

      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        coreGroup.position.set(w >= 1024 ? 3.8 : 0, w >= 1024 ? 0.2 : 1.2, -1.5);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('resize', handleResize);

      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
        },
        { threshold: 0.02 }
      );
      observer.observe(container);

      const clock = new THREE.Clock();

      const renderFrame = () => {
        animationFrameId = window.requestAnimationFrame(renderFrame);
        if (!isVisible || document.hidden) return;

        const elapsed = clock.getElapsedTime();

        pointer.x += (pointer.targetX - pointer.x) * 0.05;
        pointer.y += (pointer.targetY - pointer.y) * 0.05;

        if (!prefersReducedMotion) {
          outerMesh.rotation.y = elapsed * 0.14;
          outerMesh.rotation.x = Math.sin(elapsed * 0.2) * 0.18;

          vertexNodes.rotation.copy(outerMesh.rotation);

          innerMesh.rotation.y = -elapsed * 0.24;
          innerMesh.rotation.z = elapsed * 0.12;

          ring1.rotation.z = elapsed * 0.18;
          ring2.rotation.y = -elapsed * 0.15;

          particles.rotation.y = elapsed * 0.025;
          particles.rotation.x = Math.sin(elapsed * 0.04) * 0.04;
        }

        const scrollFactor = Math.min(window.scrollY / 900, 1);
        rootGroup.rotation.y = pointer.x * 0.22;
        rootGroup.rotation.x = pointer.y * 0.14;
        camera.position.y = -scrollFactor * 1.4;
        camera.position.z = 14 + scrollFactor * 2.4;

        renderer.render(scene, camera);
      };

      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      } else {
        renderFrame();
      }

      return () => {
        if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
        observer.disconnect();
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);

        disposables.forEach((item) => {
          if (item && typeof item.dispose === 'function') item.dispose();
        });
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
