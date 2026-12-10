import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function WhatIDoGyroScene({ activeIndex = 0 }) {
  const mountRef = useRef(null);
  const idxRef = useRef(activeIndex);

  useEffect(() => {
    idxRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 7.2;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const gyroGroup = new THREE.Group();
    gyroGroup.position.set(2.3, 0.2, 0);

    const geometries = [
      new THREE.OctahedronGeometry(1.45, 1),
      new THREE.DodecahedronGeometry(1.4, 0),
      new THREE.TorusKnotGeometry(1.05, 0.32, 120, 20),
      new THREE.IcosahedronGeometry(1.45, 1)
    ];
    const colors = [0xe5b85c, 0x10b981, 0x06b6d4, 0xf43f5e];

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: colors[0],
      metalness: 0.9,
      roughness: 0.15,
      wireframe: true
    });
    const coreMesh = new THREE.Mesh(geometries[0], coreMat);
    gyroGroup.add(coreMesh);

    // 3 Concentric Gimbal Rings
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 });
    const gRing1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.014, 16, 100), ringMat);
    const gRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.014, 16, 100), ringMat);
    const gRing3 = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.014, 16, 100), ringMat);
    gyroGroup.add(gRing1, gRing2, gRing3);

    scene.add(gyroGroup);

    const light = new THREE.PointLight(0xffffff, 60, 25);
    light.position.set(4, 4, 5);
    scene.add(light);

    let last = 0;
    let mx = 0;
    let my = 0;
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (last !== idxRef.current) {
        last = idxRef.current % geometries.length;
        coreMesh.geometry = geometries[last];
        coreMat.color.setHex(colors[last]);
      }

      coreMesh.rotation.x = t * 0.5 + my;
      coreMesh.rotation.y = t * 0.7 + mx;

      gRing1.rotation.x = t * 0.6;
      gRing1.rotation.y = t * 0.3;
      gRing2.rotation.y = -t * 0.5;
      gRing2.rotation.z = t * 0.4;
      gRing3.rotation.x = -t * 0.35;
      gRing3.rotation.z = -t * 0.45;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometries.forEach((g) => g.dispose());
      coreMat.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none z-0 opacity-75" />;
}
