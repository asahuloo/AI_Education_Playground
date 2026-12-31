import { text, type CarPart } from '../types.ts';

const part: CarPart = {
  id: 'engine',
  color: '#ce784d',
  name: text('Engine', '引擎'),
  purpose: text('Turns fuel into motion', '把燃料能量變成動力'),
  location: text('Under the hood, at the front', '車頭引擎蓋下方'),
  introduction: text(
    'In this gasoline car, the engine converts chemical energy in fuel into mechanical motion. Burning an air–fuel mixture creates hot, expanding gases that push pistons inside cylinders.',
    '這輛汽油車的引擎把燃料的化學能轉換成機械運動。空氣與燃料的混合物燃燒後，產生膨脹的高溫氣體，推動汽缸裡的活塞。',
  ),
  analogy: text(
    'Think of a bicycle crank: an up-and-down push can become a rotating motion.',
    '想像腳踏車的曲柄：上下推動的力量，可以轉換成旋轉運動。',
  ),
  steps: [
    {
      title: text('Breathe in & compress', '吸入與壓縮'),
      body: text(
        'The intake valve admits air and fuel. The piston rises with the valves closed, compressing the mixture.',
        '進氣閥讓空氣與燃料進入；氣閥關閉後，活塞向上移動，壓縮混合物。',
      ),
    },
    {
      title: text('Ignite & push', '點火與作功'),
      body: text(
        'A spark ignites the compressed mixture. Expanding gases push the piston down and turn the crankshaft.',
        '火星塞點燃壓縮後的混合物。膨脹的氣體把活塞向下推，帶動曲軸旋轉。',
      ),
    },
    {
      title: text('Exhaust & repeat', '排氣與循環'),
      body: text(
        'The piston pushes burned gases out through the exhaust valve. These four strokes repeat, while the transmission carries power toward the wheels.',
        '活塞經由排氣閥排出燃燒後的氣體。這四個行程不斷重複，再由變速箱把動力傳向車輪。',
      ),
    },
  ],
  takeaway: text(
    'An engine produces rotation; the transmission and tires turn it into useful movement along the road.',
    '引擎產生旋轉動力；變速箱和輪胎讓這份動力變成沿著道路的移動。',
  ),
  question: text(
    'What directly pushes a piston down during the power stroke?',
    '作功行程中，是什麼直接把活塞往下推？',
  ),
  options: [
    text('Expanding combustion gases', '燃燒後膨脹的氣體'),
    text('The battery', '電瓶'),
    text('Air from the radiator fan', '散熱風扇吹出的風'),
  ],
  answer: 0,
  explanation: text(
    'Combustion raises gas pressure. That pressure pushes the piston, which turns the crankshaft.',
    '燃燒提高了氣體壓力；壓力推動活塞，進而帶動曲軸。',
  ),
  related: ['transmission', 'cooling'],
  anchor: [1.25, 1.3, 0],
};

export default part;
