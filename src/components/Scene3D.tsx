"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function floatObject(group: THREE.Group, time: number, intensity: number, height: number) {
  group.rotation.set(
    Math.cos(time) * intensity / 8,
    Math.sin(time) * intensity / 8,
    Math.sin(time) * intensity / 20,
  );
  group.position.y = Math.sin(time) * height;
}

export default function Scene3D({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const setAnimationActive = useRef<((value: boolean) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("webgl2", {
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });
    if (!context) return;

    const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: false, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog("#050505", 5, 20);
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.z = 6;

    const cyanLight = new THREE.PointLight("#30d5c8", 1);
    cyanLight.position.set(10, 10, 10);
    const goldLight = new THREE.PointLight("#d4a028", 0.5);
    goldLight.position.set(-10, -10, -5);
    scene.add(new THREE.AmbientLight(0xffffff, 0.5), cyanLight, goldLight);

    const prismGeometry = new THREE.OctahedronGeometry(1);
    const prismMaterial = new THREE.MeshPhysicalMaterial({
      color: "#30d5c8",
      transmission: 1,
      thickness: 1,
      roughness: 0.1,
      ior: 1.5,
      reflectivity: 0.5,
      transparent: true,
      opacity: 0.8,
    });
    const prism = new THREE.Mesh(prismGeometry, prismMaterial);
    prism.scale.setScalar(1.2);
    const prismFloat = new THREE.Group();
    prismFloat.add(prism);
    scene.add(prismFloat);
    const prismPhase = Math.random() * Math.PI * 2;

    const shardGeometry = new THREE.PlaneGeometry(1, 0.6);
    const shardMaterials = ["#30d5c8", "#d4a028"].map((color) => new THREE.MeshPhysicalMaterial({
      color,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
      roughness: 0,
      metalness: 0.8,
    }));
    const shards = Array.from({ length: 8 }, (_, index) => {
      const mesh = new THREE.Mesh(shardGeometry, shardMaterials[index % shardMaterials.length]);
      mesh.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4,
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      mesh.scale.setScalar(0.5 + Math.random() * 0.5);
      const group = new THREE.Group();
      group.add(mesh);
      scene.add(group);
      return { group, speed: 1 + Math.random(), phase: Math.random() * Math.PI * 2 };
    });

    const positions = new Float32Array(300 * 3);
    for (let i = 0; i < positions.length; i += 3) {
      const radius = 3 + Math.random() * 4;
      const angle = Math.random() * Math.PI * 2;
      positions[i] = Math.cos(angle) * radius;
      positions[i + 1] = (Math.random() - 0.5) * 10;
      positions[i + 2] = Math.sin(angle) * radius;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.03,
      color: "#30d5c8",
      transparent: true,
      opacity: 0.4,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const timer = new THREE.Timer();
    timer.connect(document);
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(1.5, Math.max(1, window.devicePixelRatio)));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const draw = (timestamp: number) => {
      const elapsed = timer.update(timestamp).getElapsed();
      prism.rotation.set(elapsed * 0.2, elapsed * 0.1, 0);
      floatObject(prismFloat, prismPhase + elapsed / 2, 0.5, 0.1);
      for (const { group, speed, phase } of shards) {
        floatObject(group, phase + elapsed * speed / 4, 2, 0.2);
      }
      particles.rotation.y = elapsed * 0.1;
      renderer.render(scene, camera);
    };

    setAnimationActive.current = (value) => {
      if (value) timer.reset();
      renderer.setAnimationLoop(value ? draw : null);
    };

    return () => {
      setAnimationActive.current = null;
      renderer.setAnimationLoop(null);
      observer.disconnect();
      timer.dispose();
      prismGeometry.dispose();
      shardGeometry.dispose();
      particleGeometry.dispose();
      prismMaterial.dispose();
      for (const material of shardMaterials) material.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    setAnimationActive.current?.(active);
  }, [active]);

  return <canvas ref={canvasRef} className="block size-full" aria-hidden="true" />;
}
