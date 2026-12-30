import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { carParts, type PartId } from './parts';

export function createCar() {
  const group = new THREE.Group();
  const exterior: THREE.MeshStandardMaterial[] = [];
  const materials = new Map<PartId, THREE.MeshStandardMaterial>();
  const material = (color: string, shell = false) => {
    const result = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.55,
      metalness: 0.12,
    });
    if (shell) exterior.push(result);
    return result;
  };
  const paint = material('#42685e', true);
  const roof = material('#f0e8d0', true);
  const glass = material('#a5c8ca', true);
  const chrome = material('#c3c8be', true);
  const dark = material('#25312f', true);
  carParts.forEach((part) => materials.set(part.id, material(part.color)));
  const add = (
    geometry: THREE.BufferGeometry,
    mat: THREE.MeshStandardMaterial,
    position: number[],
    id?: PartId,
  ) => {
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.position.set(position[0], position[1], position[2]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (id) {
      mesh.userData.part = id;
    }
    group.add(mesh);
    return mesh;
  };
  const box = (
    size: number[],
    position: number[],
    mat: THREE.MeshStandardMaterial,
    id?: PartId,
    radius = 0.06,
  ) =>
    add(
      new RoundedBoxGeometry(size[0], size[1], size[2], 3, radius),
      mat,
      position,
      id,
    );
  const cylinder = (
    radius: number,
    depth: number,
    position: number[],
    mat: THREE.MeshStandardMaterial,
    id?: PartId,
  ) =>
    add(
      new THREE.CylinderGeometry(radius, radius, depth, 32),
      mat,
      position,
      id,
    );
  const tube = (
    points: THREE.Vector3[],
    radius: number,
    mat: THREE.MeshStandardMaterial,
    id?: PartId,
  ) =>
    add(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(points),
        48,
        radius,
        8,
        false,
      ),
      mat,
      [0, 0, 0],
      id,
    );

  // Exterior: a fictional compact hatchback, with no branded assets.
  box([4.45, 0.68, 1.92], [0, 0.98, 0], paint, undefined, 0.23);
  box([4.28, 0.19, 1.99], [0, 0.64, 0], dark);
  box([1.22, 0.17, 1.81], [1.48, 1.34, 0], paint);
  box([2.63, 0.85, 1.66], [-0.45, 1.67, 0], glass, undefined, 0.2);
  box([2.73, 0.14, 1.82], [-0.45, 2.1, 0], roof);
  box([0.12, 0.83, 1.73], [0.72, 1.69, 0], paint);
  box([0.13, 0.84, 1.73], [-1.66, 1.69, 0], paint);
  box([0.12, 0.87, 1.75], [-0.65, 1.69, 0], paint);
  for (const side of [-1, 1]) {
    box([2.55, 0.07, 0.07], [-0.45, 1.28, side * 0.99], chrome);
    box([0.3, 0.07, 0.06], [-0.47, 1.19, side * 0.99], chrome);
    box([0.3, 0.18, 0.2], [0.69, 1.48, side * 1.05], paint);
    box(
      [0.12, 0.3, 0.34],
      [-2.23, 1.06, side * 0.65],
      material('#a54336', true),
    );
    const lamp = cylinder(0.23, 0.09, [2.22, 1.18, side * 0.61], chrome);
    lamp.rotation.z = Math.PI / 2;
    const lens = cylinder(
      0.185,
      0.1,
      [2.27, 1.18, side * 0.61],
      material('#fff1bb', true),
    );
    lens.rotation.z = Math.PI / 2;
    box([1.03, 0.015, 0.12], [1.5, 1.435, side * 0.34], roof);
  }
  box([0.12, 0.28, 1.05], [2.25, 0.85, 0], dark);
  for (let i = -2; i <= 2; i++)
    box([0.14, 0.022, 1.02], [2.27, 0.85 + i * 0.045, 0], chrome);
  box([0.12, 0.12, 1.82], [2.23, 0.65, 0], chrome);
  box([0.12, 0.12, 1.82], [-2.23, 0.65, 0], chrome);
  box([0.03, 0.16, 0.42], [2.33, 0.64, 0], roof);

  const tires = material('#303633');
  const rims = material('#b4bcb6');
  for (const x of [-1.45, 1.45])
    for (const side of [-1, 1]) {
      const wheel = cylinder(
        0.49,
        0.3,
        [x, 0.53, side * 1.02],
        tires,
        'wheels',
      );
      wheel.rotation.x = Math.PI / 2;
      const rim = cylinder(
        0.305,
        0.315,
        [x, 0.53, side * 1.02],
        rims,
        'wheels',
      );
      rim.rotation.x = Math.PI / 2;
      const hub = cylinder(
        0.12,
        0.33,
        [x, 0.53, side * 1.02],
        material('#e3e6da'),
        'wheels',
      );
      hub.rotation.x = Math.PI / 2;
      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5;
        const spoke = box(
          [0.065, 0.48, 0.025],
          [x, 0.53, side * 1.187],
          dark,
          'wheels',
          0.01,
        );
        spoke.rotation.z = angle;
      }
      const disc = cylinder(
        0.32,
        0.065,
        [x, 0.53, side * 0.82],
        materials.get('brakes')!,
        'brakes',
      );
      disc.rotation.x = Math.PI / 2;
      box(
        [0.15, 0.3, 0.12],
        [x + 0.24, 0.55, side * 0.82],
        materials.get('brakes')!,
        'brakes',
      );
      const springPoints = Array.from({ length: 101 }, (_, i) => {
        const a = (i / 100) * Math.PI * 12;
        return new THREE.Vector3(
          x + 0.12 * Math.cos(a),
          0.66 + (i / 100) * 0.55,
          side * 0.71 + 0.12 * Math.sin(a),
        );
      });
      tube(springPoints, 0.032, materials.get('suspension')!, 'suspension');
      cylinder(
        0.04,
        0.65,
        [x, 0.9, side * 0.71],
        materials.get('suspension')!,
        'suspension',
      );
      box(
        [0.4, 0.08, 0.6],
        [x, 0.55, side * 0.55],
        materials.get('suspension')!,
        'suspension',
      );
    }
  const engine = materials.get('engine')!;
  box([0.76, 0.6, 0.78], [1.2, 1, 0], engine, 'engine', 0.09);
  for (let i = 0; i < 4; i++)
    box([0.7, 0.06, 0.1], [1.2, 1.33, -0.28 + i * 0.185], engine, 'engine');
  box(
    [0.55, 0.4, 0.48],
    [0.85, 0.79, -0.65],
    materials.get('transmission')!,
    'transmission',
  );
  const shaft = cylinder(
    0.06,
    1.5,
    [1.35, 0.58, 0],
    materials.get('transmission')!,
    'transmission',
  );
  shaft.rotation.x = Math.PI / 2;
  box(
    [0.48, 0.34, 0.36],
    [0.75, 1.08, 0.62],
    materials.get('battery')!,
    'battery',
  );
  box([0.09, 0.05, 0.08], [0.64, 1.27, 0.55], material('#d36350'), 'battery');
  box([0.09, 0.05, 0.08], [0.88, 1.27, 0.55], material('#39433d'), 'battery');
  box([0.16, 0.66, 1.3], [1.95, 1, 0], materials.get('cooling')!, 'cooling');
  for (let i = -5; i <= 5; i++)
    box(
      [0.18, 0.57, 0.025],
      [1.95, 1, i * 0.1],
      materials.get('cooling')!,
      'cooling',
      0.01,
    );
  tube(
    [
      new THREE.Vector3(1.93, 1.24, -0.43),
      new THREE.Vector3(1.55, 1.4, -0.45),
      new THREE.Vector3(1.23, 1.26, -0.32),
    ],
    0.055,
    materials.get('cooling')!,
    'cooling',
  );
  const steering = materials.get('steering')!;
  const ring = add(
    new THREE.TorusGeometry(0.23, 0.035, 10, 32),
    steering,
    [0.08, 1.59, 0.48],
    'steering',
  );
  ring.rotation.y = Math.PI / 3;
  tube(
    [
      new THREE.Vector3(0.08, 1.59, 0.48),
      new THREE.Vector3(0.5, 1.12, 0.48),
      new THREE.Vector3(1.2, 0.65, 0.1),
    ],
    0.045,
    steering,
    'steering',
  );
  box([0.12, 0.12, 1.5], [1.28, 0.65, 0], steering, 'steering');

  return {
    group,
    update(seeThrough: boolean, highlighted: PartId | null) {
      exterior.forEach((mat) => {
        const changed = mat.transparent !== seeThrough;
        mat.transparent = seeThrough;
        mat.opacity = seeThrough ? 0.12 : 1;
        mat.depthWrite = !seeThrough;
        if (changed) mat.needsUpdate = true;
      });
      const wheelsChanged = tires.transparent !== seeThrough;
      tires.transparent = seeThrough;
      tires.opacity = seeThrough ? 0.28 : 1;
      tires.depthWrite = !seeThrough;
      if (wheelsChanged) tires.needsUpdate = true;
      rims.transparent = seeThrough;
      rims.opacity = seeThrough ? 0.3 : 1;
      rims.depthWrite = !seeThrough;
      if (wheelsChanged) rims.needsUpdate = true;
      materials.forEach((mat, id) => {
        mat.emissive.set(id === highlighted ? mat.color : 0x000000);
        mat.emissiveIntensity = id === highlighted ? 0.45 : 0;
      });
      tires.emissive.set(highlighted === 'wheels' ? '#526f53' : '#000000');
    },
  };
}
