import { text } from '../types';

export const phases = {
  intake: {
    title: text('Intake', '進氣'),
    color: '#3c8585',
    body: text(
      'The piston moves down. The intake valve opens so fresh air and fuel can enter the cylinder.',
      '活塞向下移動，進氣閥打開，讓新鮮空氣與燃料進入汽缸。',
    ),
    notice: text(
      'Watch the green intake valve on the left.',
      '觀察左側綠色的進氣閥。',
    ),
  },
  compression: {
    title: text('Compression', '壓縮'),
    color: '#a27928',
    body: text(
      'The rising piston squeezes the trapped mixture into a smaller space. Its pressure and temperature increase.',
      '活塞上升，把封閉的混合氣壓進較小的空間，壓力與溫度隨之升高。',
    ),
    notice: text(
      'The spark starts combustion at the top in this simplified model.',
      '在這個簡化模型中，活塞到頂端時由火星塞開始點火。',
    ),
  },
  power: {
    title: text('Power', '作功'),
    color: '#bc5938',
    body: text(
      'A spark starts combustion. The expanding hot gas pushes the piston down; the connecting rod turns the crankshaft.',
      '火花引發燃燒，膨脹的高溫氣體將活塞往下推，再透過連桿帶動曲軸旋轉。',
    ),
    notice: text(
      'This is the stroke that delivers energy to the crankshaft.',
      '這個行程把能量傳給曲軸。',
    ),
  },
  exhaust: {
    title: text('Exhaust', '排氣'),
    color: '#77758c',
    body: text(
      'The exhaust valve opens. The piston rises and pushes the burned gas out, ready for a fresh charge.',
      '排氣閥打開，活塞上升，把燃燒後的廢氣排出，準備吸入新的混合氣。',
    ),
    notice: text(
      'The right valve is open; the intake valve stays closed.',
      '右側排氣閥打開，進氣閥保持關閉。',
    ),
  },
  blowdown: {
    title: text('Exhaust port uncovered', '排氣口露出'),
    color: '#77758c',
    body: text(
      'The piston uncovers the exhaust port in the cylinder wall. Burned gas can escape through this opening.',
      '活塞移動後露出汽缸壁上的排氣口，燃燒後的氣體可以從這個開口排出。',
    ),
    notice: text(
      'The exhaust port is higher than the transfer port, so it opens first and closes last.',
      '排氣口比掃氣口高，因此較早打開、較晚關閉。',
    ),
  },
  transfer: {
    title: text('Transfer & scavenging', '掃氣與換氣'),
    color: '#3c8585',
    body: text(
      'Both ports are uncovered near the bottom. Fresh mixture travels from the crankcase through the transfer passage and helps sweep burned gas out.',
      '活塞接近底部時，兩個開口同時露出。新鮮混合氣從曲軸箱經掃氣通道進入汽缸，協助排出廢氣。',
    ),
    notice: text(
      'Gas exchange overlaps the end of the downstroke and the start of the upstroke.',
      '換氣跨越向下行程的末段與向上行程的開端。',
    ),
  },
};
export type Phase = keyof typeof phases;
export const fourStrokes = [
  text('Intake', '進氣'),
  text('Compression', '壓縮'),
  text('Power', '作功'),
  text('Exhaust', '排氣'),
];
export const twoStrokes = [
  text('Power & gas exchange', '作功與換氣'),
  text('Compression & intake', '壓縮與吸氣'),
];
export const anatomy = {
  piston: {
    name: text('Piston', '活塞'),
    body: text(
      'Slides inside the cylinder. Gas pressure acts on its top; its motion also controls the two-stroke ports.',
      '在汽缸內滑動，頂部承受氣體壓力；二行程引擎還利用活塞的位置控制氣口。',
    ),
  },
  rod: {
    name: text('Connecting rod', '連桿'),
    body: text(
      'Connects the piston pin to the crank pin. It rocks side to side while keeping a fixed length.',
      '連接活塞銷與曲柄銷，在左右擺動時保持固定長度。',
    ),
  },
  crank: {
    name: text('Crankshaft', '曲軸'),
    body: text(
      'Converts the piston’s back-and-forth motion into rotation. Stored rotational energy carries the engine through the other strokes.',
      '把活塞往復運動轉換成旋轉；儲存的旋轉能量讓引擎通過其他行程。',
    ),
  },
  plug: {
    name: text('Spark plug', '火星塞'),
    body: text(
      'Provides the spark that starts combustion in these gasoline engines. It does not push the piston itself.',
      '在這些汽油引擎中提供引發燃燒的火花；火星塞本身不會推動活塞。',
    ),
  },
};
export type Anatomy = keyof typeof anatomy;
