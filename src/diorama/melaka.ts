import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  OrthographicCamera,
  PCFShadowMap,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

export async function mountMelaka(root: HTMLElement) {
  const en = document.documentElement.lang === 'en';
  const stage = root.querySelector<HTMLElement>('.stage')!;
  const status = root.querySelector<HTMLElement>('[role=status]')!;
  const toolbar = root.querySelector<HTMLElement>('footer div')!;
  try {
    const renderer = new WebGLRenderer({ antialias: true, alpha: true });
    const scene = new Scene();
    const camera = new OrthographicCamera(-7, 7, 6, -6, 0.1, 90);
    const canvas = renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute('aria-label', en ? 'Melaka in 3D. Use arrows to rotate, plus and minus to zoom, and 0 to reset.' : '马六甲老城三维模型，方向键旋转，加减键缩放，数字 0 复位');
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const { scene: city } = await loader.loadAsync(root.dataset.model!);
    city.traverse((o) => {
      if (o instanceof Mesh) o.castShadow = o.receiveShadow = true;
    });
    scene.add(city);
    const floor = new Mesh(new PlaneGeometry(90, 90), new ShadowMaterial({ opacity: 0.108 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.8;
    floor.receiveShadow = true;
    const key = new DirectionalLight('#ffedce', 2.22);
    key.position.set(-5, 10, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -7, right: 7, bottom: -7, top: 7, near: 0.5, far: 35 });
    key.shadow.bias = -0.00009;
    key.shadow.normalBias = 0.012;
    key.shadow.radius = 4;
    const rim = new DirectionalLight('#fff7e1', 0.75);
    rim.position.set(4, 6, -5);
    scene.add(key, rim, floor, new HemisphereLight('#fffaff', '#ffdeca', 1.8));
    const controls = new OrbitControls(camera, canvas);
    controls.screenSpacePanning = true;
    controls.minZoom = 0.64;
    controls.maxZoom = 3.4;
    controls.minPolarAngle = 0.075;
    controls.maxPolarAngle = 1.48;
    controls.rotateSpeed = 0.6;
    controls.zoomSpeed = 0.7;
    controls.target.set(0, 0.77, 0);
    camera.position.set(5.65, 11.74, 17);
    controls.update();
    controls.saveState();
    function draw() {
      renderer.render(scene, camera);
    }
    function resize() {
      const width = stage.clientWidth,
        height = stage.clientHeight;
      if (!width || !height) return;
      const aspect = width / height;
      const span = Math.max(6.95 / aspect, 5.78);
      Object.assign(camera, { left: -span * aspect, right: span * aspect, top: span, bottom: -span });
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      draw();
    }
    function zoom(step: number) {
      camera.zoom = Math.max(controls.minZoom, Math.min(controls.maxZoom, camera.zoom * 1.2 ** step));
      camera.updateProjectionMatrix();
      draw();
    }
    canvas.addEventListener('keydown', (event) => {
      const { key } = event;
      if (key === '0') controls.reset();
      else if (key === '+' || key === '=') zoom(1);
      else if (key === '-') zoom(-1);
      else if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp'].includes(key)) {
        const offset = camera.position.clone().sub(controls.target);
        if (key === 'ArrowUp' || key === 'ArrowDown') offset.y += key === 'ArrowUp' ? 2 : -2;
        else offset.applyAxisAngle(new Vector3(0, 1, 0), key === 'ArrowLeft' ? -0.14 : 0.14);
        camera.position.copy(offset.add(controls.target));
        controls.update();
      } else return;
      event.preventDefault();
    });
    toolbar.querySelectorAll<HTMLButtonElement>('[data-zoom]').forEach((button) => {
      button.onclick = () => zoom(Number(button.dataset.zoom));
    });
    toolbar.querySelector<HTMLButtonElement>('[data-reset]')!.onclick = () => controls.reset();
    controls.addEventListener('change', draw);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    stage.replaceChildren(canvas);
    toolbar.hidden = false;
    const touch = matchMedia('(pointer: coarse)').matches;
    status.textContent = en
      ? (touch ? 'Drag to rotate · Pinch to zoom' : 'Drag to rotate · Scroll to zoom')
      : (touch ? '拖动旋转 · 双指缩放' : '拖动旋转 · 滚轮缩放');
    window.addEventListener('pagehide', (event) => {
      if (event.persisted) return;
      observer.disconnect();
      controls.dispose();
      scene.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
    });
  } catch (err) {
    console.warn('Melaka preview unavailable', err);
    status.textContent = en ? '3D unavailable. Showing a still image.' : '无法载入 3D，当前为静态预览';
  }
}
