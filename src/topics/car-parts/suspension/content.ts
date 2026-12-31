import { text, type CarPart } from '../types.ts';

const part: CarPart = {
  id: 'suspension',
  color: '#9373b4',
  name: text('Suspension', '懸吊系統'),
  purpose: text('Keeps the ride settled', '吸收顛簸、維持接地'),
  location: text('Between the wheels and the body', '車輪與車身之間'),
  introduction: text(
    'Suspension lets the wheels move relative to the body. Springs support the car and absorb bumps; dampers control how quickly those springs move so the car does not keep bouncing.',
    '懸吊讓車輪能相對於車身上下移動。彈簧支撐車重並吸收顛簸；避震器控制彈簧運動的速度，避免車身持續彈跳。',
  ),
  analogy: text(
    'A spring is like a pogo stick. A damper is the part that stops it bouncing forever.',
    '彈簧就像彈跳桿；避震器則負責讓彈跳逐漸平穩下來。',
  ),
  steps: [
    {
      title: text('Meet a bump', '遇到顛簸'),
      body: text(
        'As a wheel moves upward, the spring compresses and stores energy instead of passing the whole jolt to the body.',
        '車輪向上移動時，彈簧壓縮並儲存能量，減少直接傳到車身的衝擊。',
      ),
    },
    {
      title: text('Control the bounce', '控制彈跳'),
      body: text(
        'A damper resists rapid motion, typically by pushing fluid through small passages. It converts some motion energy into heat.',
        '避震器通常藉由油液通過細小通道來阻礙快速運動，將部分運動能量轉換成熱。',
      ),
    },
    {
      title: text('Stay connected', '保持接地'),
      body: text(
        'Suspension arms guide the wheel. Controlled wheel movement helps the tire maintain contact and grip as the road changes.',
        '懸吊連桿引導車輪移動；受到控制的車輪運動，有助於輪胎在起伏路面上維持接地與抓地力。',
      ),
    },
  ],
  takeaway: text(
    'Springs store energy. Dampers dissipate energy. Both matter for comfort and control.',
    '彈簧儲存能量，避震器消散能量。兩者共同影響舒適性與操控。',
  ),
  question: text(
    'What happens if a spring has no damping?',
    '如果只有彈簧、沒有阻尼，會發生什麼？',
  ),
  options: [
    text('The car cannot turn', '車子不能轉彎'),
    text(
      'The body can keep bouncing after a bump',
      '經過顛簸後車身可能持續彈跳',
    ),
    text('The tire stops rotating', '輪胎停止旋轉'),
  ],
  answer: 1,
  explanation: text(
    'A spring returns its stored energy. Damping removes energy from that repeated motion and helps the car settle.',
    '彈簧會釋放儲存的能量。阻尼逐步消散來回運動的能量，讓車身穩定下來。',
  ),
  related: ['wheels', 'steering'],
  anchor: [-1.45, 1.05, 1.1],
};

export default part;
