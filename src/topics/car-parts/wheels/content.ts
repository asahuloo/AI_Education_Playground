import { text, type CarPart } from '../types.ts';

const part: CarPart = {
  id: 'wheels',
  color: '#648c75',
  name: text('Wheels & tires', '車輪與輪胎'),
  purpose: text('Connects the car to the road', '連接車輛與路面'),
  location: text('At all four corners', '車輛四個角落'),
  introduction: text(
    'A wheel supports the tire; the tire is the flexible rubber structure around it. Its small contact patch must carry the car and transmit forces for accelerating, braking, and steering.',
    '車輪支撐輪胎；輪胎是包覆在外的柔性橡膠結構。小小的接地面需要承受車重，也要傳遞加速、煞車和轉向的力量。',
  ),
  analogy: text(
    'Tires are the car’s shoes. Even a strong engine cannot help much if the shoes cannot grip the ground.',
    '輪胎是汽車的鞋子。如果鞋子抓不住地面，再強的引擎也很難發揮作用。',
  ),
  steps: [
    {
      title: text('Support the load', '支撐負載'),
      body: text(
        'Air pressure and the tire structure support the vehicle. Tire deformation creates the contact patch on the road.',
        '胎壓和輪胎結構共同支撐車輛。輪胎變形後，在路面形成接地面。',
      ),
    },
    {
      title: text('Generate grip', '產生抓地力'),
      body: text(
        'Rubber interacts with the road surface to transmit force. Road conditions, rubber properties, and tire loading all affect available grip.',
        '橡膠與路面相互作用來傳遞力量。路況、橡膠特性和輪胎負載都會影響抓地力。',
      ),
    },
    {
      title: text('Manage water', '排出積水'),
      body: text(
        'Tread grooves help channel water away. At too much speed or water depth, water can separate the tire from the road: hydroplaning.',
        '胎紋溝槽有助排水。車速或積水深度過大時，水可能把輪胎與路面隔開，造成水漂。',
      ),
    },
  ],
  takeaway: text(
    'Braking and turning share a limited grip budget. Tire contact matters to every other system.',
    '煞車和轉彎共用有限的抓地力。輪胎接地狀態影響其他每個系統。',
  ),
  question: text(
    'Which part actually touches the road during normal driving?',
    '正常行駛時，哪個零件直接接觸路面？',
  ),
  options: [
    text('The metal rim', '金屬輪圈'),
    text('The tire’s contact patch', '輪胎的接地面'),
    text('The brake disc', '煞車碟盤'),
  ],
  answer: 1,
  explanation: text(
    'The tire contact patch is the link through which acceleration, braking, and cornering forces reach the road.',
    '加速、煞車和轉彎的力量，都是經由輪胎接地面與路面交換。',
  ),
  related: ['brakes', 'suspension'],
  anchor: [-1.45, 0.45, -1.24],
};

export default part;
