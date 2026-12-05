import { useEffect, useRef } from "react";

/**
 * Pétalas em ouro rosé caindo devagar + poeira dourada cintilante.
 * Renderizado com Three.js atrás do conteúdo do Hero.
 * - Carrega o three apenas no navegador (SSR-safe, import dinâmico).
 * - Pausa quando o Hero sai da tela ou a aba fica oculta.
 * - Respeita prefers-reduced-motion (mostra um quadro estático).
 */
export function PetalField({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import(
        "three/addons/environments/RoomEnvironment.js"
      );
      if (cancelled) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const isSmall = window.innerWidth < 768;

      // ── Renderer / cena / câmera ──────────────────────────────
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      const canvas = renderer.domElement;
      canvas.style.cssText =
        "width:100%;height:100%;display:block;opacity:0;transition:opacity 1.6s ease";
      host.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 14);

      // Reflexos suaves para o brilho metálico do ouro rosé
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      scene.add(new THREE.HemisphereLight(0xfff3ee, 0xe8c4b4, 1.1));
      const key = new THREE.DirectionalLight(0xffe6d8, 1.6);
      key.position.set(4, 6, 8);
      scene.add(key);

      // ── Geometria da pétala ──────────────────────────────────
      // Contorno em forma de gota, depois curvado como uma concha.
      const shape = new THREE.Shape();
      shape.moveTo(0, -0.5);
      shape.bezierCurveTo(0.42, -0.35, 0.5, 0.15, 0.22, 0.42);
      shape.bezierCurveTo(0.12, 0.52, 0.04, 0.5, 0, 0.44);
      shape.bezierCurveTo(-0.04, 0.5, -0.12, 0.52, -0.22, 0.42);
      shape.bezierCurveTo(-0.5, 0.15, -0.42, -0.35, 0, -0.5);
      const petalGeo = new THREE.ShapeGeometry(shape, 24);
      const pos = petalGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        // concavidade lateral + leve curvatura da ponta
        pos.setZ(i, x * x * 0.9 + (y + 0.5) * (y + 0.5) * 0.18);
      }
      petalGeo.computeVertexNormals();
      petalGeo.center();

      const petalMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.55,
        roughness: 0.32,
        sheen: 1,
        sheenColor: new THREE.Color(0xffd9c7),
        sheenRoughness: 0.4,
        iridescence: 0.25,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.92,
      });

      const COUNT = isSmall ? 34 : 64;
      const petals = new THREE.InstancedMesh(petalGeo, petalMat, COUNT);
      petals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      scene.add(petals);

      // Paleta do site: ouro rosé, champagne, blush e pérola
      const palette = [0xc9896a, 0xb5714f, 0xe8b89a, 0xdba98c, 0xe9c2a6, 0xd9967a];
      const color = new THREE.Color();

      type Petal = {
        x: number; y: number; z: number;
        speed: number; sway: number; swayFreq: number; phase: number;
        rx: number; ry: number; rz: number;
        vrx: number; vry: number; vrz: number;
        scale: number;
      };

      // Área visível aproximada em cada profundidade
      const bounds = { w: 12, h: 8 };
      const rand = (a: number, b: number) => a + Math.random() * (b - a);

      const spawn = (p: Partial<Petal>, initial: boolean): Petal => {
        const z = rand(-6, 4);
        const depthScale = (14 - z) / 14; // mais longe → área maior
        return Object.assign(p, {
          z,
          x: rand(-bounds.w, bounds.w) * depthScale,
          y: initial
            ? rand(-bounds.h, bounds.h) * depthScale
            : bounds.h * depthScale + rand(0.5, 3),
          speed: rand(0.35, 0.8),
          sway: rand(0.4, 1.2),
          swayFreq: rand(0.25, 0.6),
          phase: rand(0, Math.PI * 2),
          rx: rand(0, Math.PI * 2),
          ry: rand(0, Math.PI * 2),
          rz: rand(0, Math.PI * 2),
          vrx: rand(-0.6, 0.6),
          vry: rand(-0.8, 0.8),
          vrz: rand(-0.4, 0.4),
          scale: rand(0.45, 1.0),
        }) as Petal;
      };

      const state: Petal[] = [];
      for (let i = 0; i < COUNT; i++) {
        state.push(spawn({}, true));
        color.setHex(palette[i % palette.length]);
        petals.setColorAt(i, color);
      }
      if (petals.instanceColor) petals.instanceColor.needsUpdate = true;

      // ── Poeira dourada ───────────────────────────────────────
      const dustCanvas = document.createElement("canvas");
      dustCanvas.width = dustCanvas.height = 64;
      const ctx = dustCanvas.getContext("2d")!;
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.25, "rgba(255,236,220,0.85)");
      grad.addColorStop(1, "rgba(255,236,220,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      const dustTex = new THREE.CanvasTexture(dustCanvas);
      dustTex.colorSpace = THREE.SRGBColorSpace;

      const DUST = isSmall ? 140 : 280;
      const dustGeo = new THREE.BufferGeometry();
      const dustPos = new Float32Array(DUST * 3);
      const dustSeed = new Float32Array(DUST);
      for (let i = 0; i < DUST; i++) {
        dustPos[i * 3] = rand(-16, 16);
        dustPos[i * 3 + 1] = rand(-10, 10);
        dustPos[i * 3 + 2] = rand(-8, 6);
        dustSeed[i] = Math.random() * Math.PI * 2;
      }
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
      dustGeo.setAttribute("seed", new THREE.BufferAttribute(dustSeed, 1));

      const dustMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uMap: { value: dustTex },
          uColor: { value: new THREE.Color(0xd59a78) },
          uPixelRatio: { value: renderer.getPixelRatio() },
        },
        vertexShader: /* glsl */ `
          attribute float seed;
          uniform float uTime;
          uniform float uPixelRatio;
          varying float vTwinkle;
          void main() {
            vec3 p = position;
            p.y += sin(uTime * 0.25 + seed) * 0.4;
            p.x += cos(uTime * 0.2 + seed * 1.3) * 0.3;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            vTwinkle = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * 1.4 + seed * 7.0), 3.0);
            gl_PointSize = (4.0 + 6.0 * vTwinkle) * uPixelRatio * (10.0 / -mv.z);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform sampler2D uMap;
          uniform vec3 uColor;
          varying float vTwinkle;
          void main() {
            vec4 t = texture2D(uMap, gl_PointCoord);
            gl_FragColor = vec4(uColor, t.a * vTwinkle * 0.85);
          }
        `,
      });
      const dust = new THREE.Points(dustGeo, dustMat);
      scene.add(dust);

      // ── Tamanho ──────────────────────────────────────────────
      const resize = () => {
        const w = host.clientWidth || 1;
        const h = host.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        // Ajusta a largura da "chuva" de pétalas à proporção da tela
        const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
        bounds.h = halfH + 1;
        bounds.w = halfH * camera.aspect + 1;
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      // ── Interação: parallax com o mouse e o scroll ───────────
      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointer = (e: PointerEvent) => {
        pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      // ── Loop ─────────────────────────────────────────────────
      const dummy = new THREE.Object3D();
      const clock = new THREE.Clock();
      let elapsed = 0;

      const step = (dt: number) => {
        elapsed += dt;
        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;
        camera.position.x = pointer.x * 0.9;
        camera.position.y = -pointer.y * 0.6 + window.scrollY * 0.002;
        camera.lookAt(0, window.scrollY * 0.002, 0);

        for (let i = 0; i < COUNT; i++) {
          const p = state[i];
          p.y -= p.speed * dt;
          p.x += Math.sin(elapsed * p.swayFreq + p.phase) * p.sway * dt;
          p.rx += p.vrx * dt;
          p.ry += p.vry * dt;
          p.rz += p.vrz * dt;
          const depthScale = (14 - p.z) / 14;
          if (p.y < -bounds.h * depthScale - 1.5) spawn(p, false);

          dummy.position.set(p.x, p.y, p.z);
          // balanço tipo "folha caindo"
          dummy.rotation.set(
            p.rx + Math.sin(elapsed * 1.1 + p.phase) * 0.6,
            p.ry,
            p.rz + Math.cos(elapsed * 0.9 + p.phase) * 0.4,
          );
          dummy.scale.setScalar(p.scale);
          dummy.updateMatrix();
          petals.setMatrixAt(i, dummy.matrix);
        }
        petals.instanceMatrix.needsUpdate = true;
        dustMat.uniforms.uTime.value = elapsed;
      };

      let running = false;
      const loop = () => {
        step(Math.min(clock.getDelta(), 0.05));
        renderer.render(scene, camera);
      };
      const start = () => {
        if (running || reduceMotion) return;
        running = true;
        clock.getDelta();
        renderer.setAnimationLoop(loop);
      };
      const stop = () => {
        running = false;
        renderer.setAnimationLoop(null);
      };

      // primeiro quadro (também é o quadro estático do reduced-motion)
      step(0.016);
      renderer.render(scene, camera);
      requestAnimationFrame(() => (canvas.style.opacity = "1"));

      const io = new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? start() : stop()),
        { threshold: 0 },
      );
      io.observe(host);
      const onVisibility = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVisibility);

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVisibility);
        petalGeo.dispose();
        petalMat.dispose();
        dustGeo.dispose();
        dustMat.dispose();
        dustTex.dispose();
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        canvas.remove();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className={`pointer-events-none ${className}`}
    />
  );
}
