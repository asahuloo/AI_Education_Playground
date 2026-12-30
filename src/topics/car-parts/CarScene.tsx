import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Layers,
  MousePointer2,
} from 'lucide-react';
import type { Language } from '../../types';
import { SubjectArt } from '../../components/Artwork';
import { carParts, partLink, type PartId } from './parts';
import { createCar } from './carModel';

type SceneApi = {
  update: (seeThrough: boolean, highlighted: PartId | null) => void;
  rotate: (direction: number) => void;
  zoom: (scale: number) => void;
  reset: () => void;
};
export default function CarScene({
  language,
  highlighted,
  onHighlight,
}: {
  language: Language;
  highlighted: PartId | null;
  onHighlight: (id: PartId | null) => void;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const markers = useRef<(HTMLAnchorElement | null)[]>([]);
  const leaders = useRef<(SVGLineElement | null)[]>([]);
  const api = useRef<SceneApi | null>(null);
  const onHighlightRef = useRef(onHighlight);
  onHighlightRef.current = onHighlight;
  const [seeThrough, setSeeThrough] = useState(false);
  const [failed, setFailed] = useState(false);
  const en = language === 'en';

  useEffect(() => {
    const host = mount.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.setClearColor('#e4e5d7', 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
    const defaultPosition = new THREE.Vector3(7, 4.5, 6.5);
    camera.position.copy(defaultPosition);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1, 0);
    controls.enablePan = false;
    controls.minDistance = 5.8;
    controls.maxDistance = 14;
    controls.minPolarAngle = 0.2;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.update();
    scene.add(new THREE.HemisphereLight('#fff5dc', '#8a9b91', 3));
    const light = new THREE.DirectionalLight('#fff4df', 4);
    light.position.set(3, 7, 5);
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    Object.assign(light.shadow.camera, {
      left: -5,
      right: 5,
      top: 5,
      bottom: -5,
    });
    light.shadow.bias = -0.001;
    scene.add(light);
    const fill = new THREE.DirectionalLight('#c2dce2', 2);
    fill.position.set(-4, 3, -4);
    scene.add(fill);
    const car = createCar();
    scene.add(car.group);
    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(3.3, 3.4, 0.12, 64),
      new THREE.MeshStandardMaterial({ color: '#d6d9c9', roughness: 1 }),
    );
    ground.position.y = -0.07;
    ground.receiveShadow = true;
    scene.add(ground);
    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(2.94, 0.012, 6, 100),
      new THREE.MeshBasicMaterial({ color: '#a6b6a1' }),
    );
    orbit.rotation.x = -Math.PI / 2;
    orbit.position.y = 0.002;
    scene.add(orbit);
    let frame = 0;
    let disposed = false;
    const render = () => {
      if (disposed) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        renderer.render(scene, camera);
        const rect = host.getBoundingClientRect();
        const points = carParts.map((part) => {
          const projected = new THREE.Vector3(...part.anchor).project(camera);
          const x = (projected.x * 0.5 + 0.5) * rect.width;
          const y = (-projected.y * 0.5 + 0.5) * rect.height;
          return {
            x,
            y,
            anchorX: x,
            anchorY: y,
            visible:
              Math.abs(projected.x) < 0.94 &&
              Math.abs(projected.y) < 0.9 &&
              projected.z < 1,
          };
        });
        // Keep nearby hotspots separate on small screens.
        for (let pass = 0; pass < 12; pass++) {
          points.forEach((point, i) => {
            if (!point.visible) return;
            for (let j = i + 1; j < points.length; j++) {
              const other = points[j];
              if (!other.visible) continue;
              const dx = other.x - point.x || 0.01;
              const dy = other.y - point.y || 0.01;
              const distance = Math.hypot(dx, dy);
              if (distance >= 38) continue;
              const shift = (38 - distance) / 2;
              point.x -= (dx / distance) * shift;
              point.y -= (dy / distance) * shift;
              other.x += (dx / distance) * shift;
              other.y += (dy / distance) * shift;
            }
            point.x = THREE.MathUtils.clamp(point.x, 20, rect.width - 20);
            point.y = THREE.MathUtils.clamp(point.y, 20, rect.height - 40);
          });
        }
        points.forEach((point, i) => {
          const marker = markers.current[i];
          const line = leaders.current[i];
          if (!marker || !line) return;
          marker.style.left = `${point.x}px`;
          marker.style.top = `${point.y}px`;
          marker.style.visibility = line.style.visibility = point.visible
            ? 'visible'
            : 'hidden';
          line.setAttribute('x1', String(point.anchorX));
          line.setAttribute('y1', String(point.anchorY));
          line.setAttribute('x2', String(point.x));
          line.setAttribute('y2', String(point.y));
        });
      });
    };
    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      render();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    controls.addEventListener('change', render);
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const hit = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        (-(event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);
      const intersections = raycaster.intersectObjects(car.group.children);
      const first = intersections.find(
        (item) =>
          !((item.object as THREE.Mesh).material as THREE.MeshStandardMaterial)
            .transparent,
      );
      return first?.object.userData.part as PartId | undefined;
    };
    let down: { x: number; y: number } | null = null;
    const pointerDown = (event: PointerEvent) => {
      down = { x: event.clientX, y: event.clientY };
    };
    const pointerUp = (event: PointerEvent) => {
      if (
        down &&
        Math.hypot(event.clientX - down.x, event.clientY - down.y) < 5
      ) {
        const id = hit(event);
        if (id) window.location.hash = partLink(id).slice(1);
      }
      down = null;
    };
    const pointerMove = (event: PointerEvent) => {
      if (event.buttons) return;
      const id = hit(event);
      renderer.domElement.style.cursor = id ? 'pointer' : 'grab';
      onHighlightRef.current(id ?? null);
    };
    const pointerLeave = () => {
      down = null;
      onHighlightRef.current(null);
    };
    const lost = (event: Event) => {
      event.preventDefault();
      setFailed(true);
    };
    renderer.domElement.addEventListener('pointerdown', pointerDown);
    renderer.domElement.addEventListener('pointerup', pointerUp);
    renderer.domElement.addEventListener('pointermove', pointerMove);
    renderer.domElement.addEventListener('pointerleave', pointerLeave);
    renderer.domElement.addEventListener('webglcontextlost', lost);
    api.current = {
      update(transparent, id) {
        car.update(transparent, id);
        render();
      },
      rotate(direction) {
        const offset = camera.position.clone().sub(controls.target);
        offset.applyAxisAngle(
          new THREE.Vector3(0, 1, 0),
          (direction * Math.PI) / 6,
        );
        camera.position.copy(controls.target).add(offset);
        controls.update();
      },
      zoom(scale) {
        const offset = camera.position.clone().sub(controls.target);
        offset.setLength(
          THREE.MathUtils.clamp(
            offset.length() * scale,
            controls.minDistance,
            controls.maxDistance,
          ),
        );
        camera.position.copy(controls.target).add(offset);
        controls.update();
      },
      reset() {
        camera.position.copy(defaultPosition);
        controls.target.set(0, 1, 0);
        controls.update();
      },
    };
    resize();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      api.current = null;
      renderer.domElement.removeEventListener('pointerdown', pointerDown);
      renderer.domElement.removeEventListener('pointerup', pointerUp);
      renderer.domElement.removeEventListener('pointermove', pointerMove);
      renderer.domElement.removeEventListener('pointerleave', pointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', lost);
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          geometries.add(object.geometry);
          (Array.isArray(object.material)
            ? object.material
            : [object.material]
          ).forEach((mat) => materials.add(mat));
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((mat) => mat.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);
  useEffect(() => {
    api.current?.update(seeThrough, highlighted);
  }, [seeThrough, highlighted]);

  return (
    <div className="car-viewer">
      <div className="car-viewer-toolbar">
        <span>
          <span className="live-3d" />{' '}
          {en ? 'THE LITTLE GARAGE' : '小小汽車工作室'}
        </span>
        <button
          className="car-toggle"
          aria-pressed={seeThrough}
          disabled={failed}
          onClick={() => setSeeThrough(!seeThrough)}
        >
          <Layers size={16} />
          {en ? 'See inside' : '透視內部'}
        </button>
      </div>
      <div
        ref={mount}
        className="car-canvas"
        role="group"
        aria-label={
          en
            ? 'Interactive 3D car. Use the view buttons or drag to rotate; select a numbered part to learn.'
            : '互動 3D 汽車。用視角按鈕或拖曳旋轉，選擇編號零件開始學習。'
        }
      >
        {failed ? (
          <div className="car-fallback">
            <SubjectArt subject="car-parts" />
            <p>
              {en
                ? '3D is unavailable in this browser. You can still explore every part using the list.'
                : '此瀏覽器無法顯示 3D，仍可使用零件列表閱讀所有教材。'}
            </p>
          </div>
        ) : (
          <div className="car-markers">
            <svg className="car-leaders" aria-hidden="true">
              {carParts.map((part, i) => (
                <line
                  key={part.id}
                  ref={(element) => {
                    leaders.current[i] = element;
                  }}
                  stroke={part.color}
                  strokeWidth="1.5"
                />
              ))}
            </svg>
            {carParts.map((part, i) => (
              <a
                key={part.id}
                ref={(element) => {
                  markers.current[i] = element;
                }}
                href={partLink(part.id)}
                className={`car-marker ${highlighted === part.id ? 'is-highlighted' : ''}`}
                style={{ '--part-color': part.color } as React.CSSProperties}
                aria-label={`${i + 1}. ${part.name[language]}`}
                onMouseEnter={() => onHighlight(part.id)}
                onMouseLeave={() => onHighlight(null)}
                onFocus={() => onHighlight(part.id)}
                onBlur={() => onHighlight(null)}
              >
                <span>{i + 1}</span>
                <span className="marker-tooltip">{part.name[language]}</span>
              </a>
            ))}
          </div>
        )}
        <span className="car-stage-label">
          {en ? 'A small car. A world of ideas.' : '一輛小車，裝著大大的學問。'}
        </span>
      </div>
      <div className="car-viewer-bottom">
        <span>
          <MousePointer2 size={15} />
          {en
            ? 'Drag to rotate · Scroll or pinch to zoom'
            : '拖曳旋轉・滾輪或雙指縮放'}
        </span>
        <div className="car-view-buttons">
          <button
            disabled={failed}
            aria-label={en ? 'Rotate left' : '向左旋轉'}
            onClick={() => api.current?.rotate(-1)}
          >
            <RotateCcw size={17} />
          </button>
          <button
            disabled={failed}
            aria-label={en ? 'Rotate right' : '向右旋轉'}
            onClick={() => api.current?.rotate(1)}
          >
            <RotateCw size={17} />
          </button>
          <button
            disabled={failed}
            aria-label={en ? 'Zoom in' : '放大'}
            onClick={() => api.current?.zoom(0.85)}
          >
            <ZoomIn size={17} />
          </button>
          <button
            disabled={failed}
            aria-label={en ? 'Zoom out' : '縮小'}
            onClick={() => api.current?.zoom(1.18)}
          >
            <ZoomOut size={17} />
          </button>
          <button
            disabled={failed}
            onClick={() => {
              api.current?.reset();
              setSeeThrough(false);
            }}
          >
            {en ? 'Reset' : '重設'}
          </button>
        </div>
      </div>
    </div>
  );
}
