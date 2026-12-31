import { useEffect, useRef } from "react";

export function HeroDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    const init = async () => {
      const THREE = await import("three");
      if (cancelled || !canvasRef.current) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return;
      }

      const width = parent.clientWidth || 1;
      const height = parent.clientHeight || 1;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 5;

      const count = 65;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: 0xe5c168,
        size: 0.032,
        transparent: true,
        opacity: 0.42,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      let isVisible = true;
      const observer = new IntersectionObserver(
        (entries) => {
          const first = entries[0];
          if (first) {
            isVisible = first.isIntersecting;
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(parent);

      const startTime = performance.now();
      let rafId = 0;

      const animate = () => {
        if (cancelled) return;
        rafId = window.requestAnimationFrame(animate);
        if (!isVisible || document.hidden) return;
        const elapsed = (performance.now() - startTime) / 1000;
        points.rotation.y = elapsed * 0.03;
        points.position.y = Math.sin(elapsed * 0.4) * 0.12;
        renderer.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        const nextWidth = parent.clientWidth;
        const nextHeight = parent.clientHeight;
        if (!nextWidth || !nextHeight) return;
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(nextWidth, nextHeight, false);
      };
      window.addEventListener("resize", handleResize);

      cleanupFn = () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", handleResize);
        observer.disconnect();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    };

    void init();

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="hero-dust-canvas"
      className="pointer-events-none absolute inset-0 h-full w-full rounded-2xl"
      aria-hidden="true"
    />
  );
}
