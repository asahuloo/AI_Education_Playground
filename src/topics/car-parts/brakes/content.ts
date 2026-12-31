import { text, type CarPart } from '../types.ts';

const part: CarPart = {
  id: 'brakes',
  color: '#c75a59',
  name: text('Brakes', '煞車系統'),
  purpose: text('Turns motion into heat', '把動能轉換成熱'),
  location: text('At the wheel hubs', '車輪輪轂附近'),
  introduction: text(
    'Disc brakes use friction to slow a rotating wheel. Pressing the pedal builds hydraulic pressure, causing a caliper to squeeze brake pads against a metal disc that rotates with the wheel.',
    '碟式煞車利用摩擦力減慢車輪旋轉。踩下踏板後，液壓提高，使卡鉗把煞車來令片壓向隨車輪旋轉的金屬碟盤。',
  ),
  analogy: text(
    'Rub your palms together: friction resists movement and makes heat. Brakes use that same energy conversion.',
    '搓搓雙手：摩擦會阻礙移動，也會產生熱。煞車運用的就是這種能量轉換。',
  ),
  steps: [
    {
      title: text('Build pressure', '建立壓力'),
      body: text(
        'The pedal acts on a master cylinder, usually with assistance. Brake fluid transmits pressure to the wheel brakes.',
        '踏板作用於煞車總泵，通常有輔助機構。煞車油把壓力傳到車輪的煞車機構。',
      ),
    },
    {
      title: text('Create friction', '產生摩擦'),
      body: text(
        'Caliper pistons push pads against the disc. Friction opposes rotation and heats the pads and disc.',
        '卡鉗活塞把來令片壓向碟盤。摩擦力阻礙旋轉，使來令片與碟盤升溫。',
      ),
    },
    {
      title: text('Slow the car', '減慢車速'),
      body: text(
        'Tire grip transfers braking force to the road. ABS can modulate pressure to help prevent wheel lock, but it cannot create grip that the road lacks.',
        '輪胎抓地力把煞車作用傳到路面。ABS 可以調節壓力，協助防止車輪鎖死，但不能憑空增加路面缺乏的抓地力。',
      ),
    },
  ],
  takeaway: text(
    'Brakes slow the wheels; tire–road grip is what slows the whole car.',
    '煞車減慢車輪；輪胎與路面之間的抓地力讓整輛車減速。',
  ),
  question: text(
    'Where does most of the motion energy go in friction braking?',
    '使用摩擦煞車時，大部分動能變成了什麼？',
  ),
  options: [
    text('Fuel in the tank', '油箱裡的燃料'),
    text('Stored spring energy', '彈簧的儲存能量'),
    text('Heat in the brakes and surroundings', '煞車與周圍環境中的熱'),
  ],
  answer: 2,
  explanation: text(
    'Friction converts kinetic energy into thermal energy. This is why brake discs get hot.',
    '摩擦把動能轉換成熱能，所以煞車碟盤會變熱。',
  ),
  related: ['wheels', 'suspension'],
  anchor: [1.45, 0.55, 1.24],
};

export default part;
