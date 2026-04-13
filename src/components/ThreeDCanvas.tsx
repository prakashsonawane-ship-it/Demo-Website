import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeDCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();
    const width = mount.clientWidth;
    const height = mount.clientHeight;
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x3b82f6, 3, 20);
    pointLight1.position.set(3, 3, 3);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xf97316, 2, 20);
    pointLight2.position.set(-3, -2, 2);
    scene.add(pointLight2);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Materials
    const metalMaterial = new THREE.MeshStandardMaterial({
      color: 0x8090a0,
      metalness: 1.0,
      roughness: 0.2,
      envMapIntensity: 1.0,
    });

    const accentMaterial = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.8,
      roughness: 0.1,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.3,
    });

    const orangeMaterial = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      metalness: 0.6,
      roughness: 0.3,
      emissive: 0xea580c,
      emissiveIntensity: 0.2,
    });

    // Main mould block - central box
    const mouldGeom = new THREE.BoxGeometry(2.2, 1.6, 1.2);
    const mould = new THREE.Mesh(mouldGeom, metalMaterial);
    scene.add(mould);

    // Cavity cutout effect - inner indentations
    const cavityGeom = new THREE.BoxGeometry(1.4, 0.9, 0.4);
    const cavityMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.5,
      roughness: 0.8,
    });
    const cavity = new THREE.Mesh(cavityGeom, cavityMat);
    cavity.position.z = 0.5;
    scene.add(cavity);

    // Mould halves separator line - edges
    const edgeGeom = new THREE.EdgesGeometry(mouldGeom);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x3b82f6, linewidth: 2 });
    const edges = new THREE.LineSegments(edgeGeom, edgeMat);
    mould.add(edges);

    // Floating geometric shapes - representing mould products
    const shapes: THREE.Mesh[] = [];

    const createFloatingShape = (
      geometry: THREE.BufferGeometry,
      material: THREE.Material,
      x: number,
      y: number,
      z: number
    ) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      shapes.push(mesh);
      return mesh;
    };

    // Torus (ring mould)
    createFloatingShape(
      new THREE.TorusGeometry(0.35, 0.12, 16, 60),
      accentMaterial,
      3.2, 1.5, 0
    );

    // Cylinder mould part
    createFloatingShape(
      new THREE.CylinderGeometry(0.25, 0.3, 0.8, 32),
      metalMaterial,
      -3.5, 1.2, -0.5
    );

    // Small cube mould piece
    createFloatingShape(
      new THREE.BoxGeometry(0.5, 0.5, 0.5),
      orangeMaterial,
      3.0, -1.5, 0.5
    );

    // Cone (funnel/sprue)
    createFloatingShape(
      new THREE.ConeGeometry(0.25, 0.8, 32),
      accentMaterial,
      -3.0, -1.2, 0
    );

    // Icosahedron (complex mould shape)
    createFloatingShape(
      new THREE.IcosahedronGeometry(0.35),
      metalMaterial,
      0.5, 2.5, -1
    );

    // Octahedron
    createFloatingShape(
      new THREE.OctahedronGeometry(0.3),
      orangeMaterial,
      -1, -2.5, -0.5
    );

    // Particles - floating sparks/dust
    const particleCount = 200;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 16;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x3b82f6,
      size: 0.05,
      transparent: true,
      opacity: 0.7,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // Grid helper
    const gridHelper = new THREE.GridHelper(20, 30, 0x1e3a5f, 0x0f1f30);
    gridHelper.position.y = -2.5;
    gridHelper.material.opacity = 0.4;
    (gridHelper.material as THREE.Material).transparent = true;
    scene.add(gridHelper);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation
    let animFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Rotate mould block
      mould.rotation.y = Math.sin(t * 0.3) * 0.4 + mouseX * 0.3;
      mould.rotation.x = Math.sin(t * 0.2) * 0.15 + mouseY * 0.15;
      cavity.rotation.copy(mould.rotation);

      // Camera sway
      camera.position.x = mouseX * 0.8;
      camera.position.y = -mouseY * 0.5;
      camera.lookAt(scene.position);

      // Animate floating shapes
      shapes.forEach((shape, i) => {
        shape.rotation.x += 0.005 + i * 0.002;
        shape.rotation.y += 0.008 + i * 0.001;
        shape.position.y += Math.sin(t + i) * 0.003;
      });

      // Rotate particles slowly
      particles.rotation.y += 0.001;
      particles.rotation.x += 0.0005;

      // Light orbit
      pointLight1.position.x = Math.sin(t * 0.5) * 5;
      pointLight1.position.z = Math.cos(t * 0.5) * 5;
      pointLight2.position.x = Math.cos(t * 0.4) * 4;
      pointLight2.position.z = Math.sin(t * 0.4) * 4;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 1 }}
    />
  );
}
