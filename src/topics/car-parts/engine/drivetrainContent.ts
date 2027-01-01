import { text } from '../types';
import type { DriveMode } from './drivetrain';

export type DriveStage =
  'crank' | 'flywheel' | 'coupler' | 'gearbox' | 'differential' | 'wheels';
export const driveStages: DriveStage[] = [
  'crank',
  'flywheel',
  'coupler',
  'gearbox',
  'differential',
  'wheels',
];
const common = {
  crank: {
    name: text('Piston & crankshaft', '活塞與曲軸'),
    short: text('Turn a push into rotation', '把推力變成旋轉'),
    body: text(
      'Combustion pressure pushes the piston. The connecting rod applies a turning moment to the crankshaft. In a four-stroke cylinder, only one of every four strokes supplies combustion work; rotation carries on through the other three.',
      '燃燒壓力推動活塞，連桿再對曲軸施加扭矩。四行程汽缸中，每四個行程只有一個由燃燒作功；曲軸在其餘三個行程也持續旋轉。',
    ),
    try: text(
      'Play the model. The orange chamber appears once per two crankshaft turns.',
      '播放模型：曲軸轉兩圈，橘色燃燒室才會亮起一次。',
    ),
  },
  gearbox: {
    name: text('Transmission', '變速箱'),
    short: text('Trade speed for torque', '以轉速換取扭力'),
    body: text(
      'A lower gear reduces output speed and increases torque. A higher gear produces more output turns at the same engine RPM. Neutral disconnects the output path even while the input can rotate. Gears redirect energy; they do not create power.',
      '低檔降低輸出轉速、增加扭力；相同引擎轉速下，高檔讓輸出軸轉得更快。空檔切斷輸出路徑，即使輸入軸仍可能旋轉。齒輪傳遞能量，不會創造功率。',
    ),
    try: text(
      'Keep engine RPM fixed. Compare 1st and 3rd, then select N. The shaft between the gearbox and differential is the driveshaft in this schematic.',
      '保持引擎轉速，切換 1 檔與 3 檔，再選 N。此圖中，變速箱與差速器間的軸代表傳動軸。',
    ),
  },
  differential: {
    name: text('Final drive & differential', '最終傳動與差速器'),
    short: text('Share motion between two wheels', '把旋轉傳到左右輪'),
    body: text(
      'The final-drive gears reduce speed again. The differential then drives two axle shafts while allowing different wheel speeds. In this ideal open differential, the left and right wheel speeds average to the carrier speed; axle torques are equal, not wheel speeds.',
      '最終傳動齒輪再次降低轉速；差速器透過兩支半軸驅動車輪，並允許左右輪轉速不同。在這個理想開放式差速器中，左右輪平均轉速等於差速器殼轉速；兩側半軸扭力相等，轉速則不必相等。',
    ),
    try: text(
      'Select a left turn: the right wheel is outside the bend and travels farther, so it rotates faster.',
      '選擇左轉：右輪位於彎道外側，要走更長的路，因此轉得更快。',
    ),
  },
  wheels: {
    name: text('Drive wheels', '驅動輪'),
    short: text('Use road grip to move the car', '靠輪胎抓地推動車輛'),
    body: text(
      'The axle shafts turn the drive wheels. At the contact patches, tires push backward on the road and the road pushes the car forward. Grip limits the force that can be transmitted. Only the driven axle is shown here.',
      '半軸帶動驅動輪旋轉。輪胎在接地處向後推路面，路面便向前推車輛；抓地力限制了可傳遞的力量。此圖只畫出有動力的車軸。',
    ),
    try: text(
      'Compare the two RPM readings while turning. Their average stays unchanged at the same gear and engine RPM.',
      '轉彎時比較兩輪 RPM：檔位與引擎轉速相同時，兩輪轉速的平均值保持不變。',
    ),
  },
};
const variants = {
  manual: {
    flywheel: {
      name: text('Flywheel', '飛輪'),
      short: text('Store rotational energy', '儲存旋轉能量'),
      body: text(
        'The flywheel is attached to the crankshaft. Its rotational inertia smooths changes between power pulses and helps carry the engine through the non-power strokes. It also provides a friction surface for the clutch. It stores energy; it does not add energy.',
        '飛輪連接曲軸，利用轉動慣性減緩作功脈衝之間的轉速變化，協助引擎完成非作功行程。它也是離合器的摩擦接觸面。飛輪儲存能量，不會增加能量。',
      ),
      try: text(
        'Release the clutch. The crankshaft and flywheel still rotate together, while engine drive to the gearbox is interrupted.',
        '分離離合器：曲軸與飛輪仍一起旋轉，但引擎往變速箱的動力路徑被切斷。',
      ),
    },
    coupler: {
      name: text('Clutch', '離合器'),
      short: text('Connect or interrupt engine drive', '接合或切斷引擎傳動'),
      body: text(
        'When engaged, the pressure plate clamps the clutch disc against the flywheel. The disc drives the transmission input shaft. Pressing the pedal releases the clamp and interrupts torque transfer. Partial engagement during launch involves slip and heat.',
        '接合時，壓板把離合器片壓向飛輪，由離合器片帶動變速箱輸入軸。踩下踏板會解除壓緊、切斷扭力傳遞。起步時的半接合包含滑動與發熱。',
      ),
      try: text(
        'Toggle engaged / released. These are ideal end states; clutch slip during launch is not simulated.',
        '切換接合／分離。這裡展示兩種理想端點，不模擬起步的半離合。',
      ),
    },
  },
  automatic: {
    flywheel: {
      name: text('Flexplate', '柔性傳動盤'),
      short: text('Connect the crank to the converter', '連接曲軸與扭力轉換器'),
      body: text(
        'A typical torque-converter automatic uses a flexplate between the crankshaft and converter housing. It is thinner than a conventional manual flywheel and is not a dry-clutch friction surface. The converter assembly contributes rotating inertia.',
        '一般使用扭力轉換器的自排，會以柔性傳動盤連接曲軸與轉換器外殼。它比傳統手排飛輪薄，也不是乾式離合器的摩擦面；轉換器組件本身也提供轉動慣性。',
      ),
      try: text(
        'The flexplate and converter pump follow engine speed, even when the turbine is held still.',
        '即使渦輪被保持不動，柔性傳動盤與泵輪仍跟著引擎旋轉。',
      ),
    },
    coupler: {
      name: text('Torque converter', '扭力轉換器'),
      short: text('Transfer torque through fluid', '透過油液傳遞扭力'),
      body: text(
        'The engine-driven pump moves fluid toward the turbine, which drives the gearbox input. The stator redirects returning flow and can help multiply torque at low turbine speed. A lock-up clutch can join input and output mechanically to eliminate slip.',
        '引擎帶動泵輪，推動油液流向渦輪，再由渦輪帶動變速箱輸入軸。導輪改變回流方向，在渦輪低轉速時可協助放大扭力；鎖止離合器則能機械連接輸入與輸出，消除滑差。',
      ),
      try: text(
        'Try fluid coupling, lock-up, and brakes held. With brakes held, the pump can turn while the turbine is still: torque is transmitted, but output power is zero.',
        '試試油液傳動、鎖止與踩住煞車。踩住煞車時，泵輪仍可旋轉、渦輪不動：仍可傳遞扭力，但輸出功率為零。',
      ),
    },
  },
};
export const stageContent = (mode: DriveMode) => ({
  ...common,
  ...variants[mode],
});
export const drivePrompts = [
  text(
    'Release the clutch. Which parts keep rotating?',
    '分離離合器：哪些零件仍在轉？',
  ),
  text(
    'Use the same engine RPM in 1st and 3rd. Which turns the wheels faster?',
    '引擎轉速固定時，1 檔與 3 檔，哪個讓車輪轉得較快？',
  ),
  text(
    'Turn left. Why does the right wheel need more turns?',
    '向左轉彎：為什麼右輪需要轉更多圈？',
  ),
];
