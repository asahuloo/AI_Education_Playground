import type { Localized } from '../../types';

const text = (en: string, zh: string): Localized => ({ en, 'zh-TW': zh });
export type PartId =
  | 'engine'
  | 'suspension'
  | 'brakes'
  | 'transmission'
  | 'wheels'
  | 'steering'
  | 'battery'
  | 'cooling';
export type CarPart = {
  id: PartId;
  color: string;
  name: Localized;
  purpose: Localized;
  location: Localized;
  introduction: Localized;
  analogy: Localized;
  steps: { title: Localized; body: Localized }[];
  takeaway: Localized;
  question: Localized;
  options: Localized[];
  answer: number;
  explanation: Localized;
  related: PartId[];
  anchor: [number, number, number];
};
export const carParts: CarPart[] = [
  {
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
  },
  {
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
  },
  {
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
  },
  {
    id: 'transmission',
    color: '#cd9d3f',
    name: text('Transmission', '變速箱'),
    purpose: text('Matches power to the journey', '讓動力配合行駛需求'),
    location: text(
      'Beside the engine in this front-wheel-drive layout',
      '這個前輪驅動配置中，位於引擎旁邊',
    ),
    introduction: text(
      'The transmission changes the relationship between engine speed and wheel speed. Different gear ratios let the car pull away, climb a hill, or cruise without asking the engine to work at an unsuitable speed.',
      '變速箱改變引擎轉速與車輪轉速的比例。不同齒輪比讓車子能起步、爬坡或巡航，同時讓引擎在合適的轉速運作。',
    ),
    analogy: text(
      'Like bicycle gears: a low gear makes climbing easier, but you pedal more times for each turn of the wheel.',
      '就像腳踏車變速：低檔爬坡比較省力，但車輪每轉一圈，需要踩更多圈。',
    ),
    steps: [
      {
        title: text('Receive rotation', '接收旋轉動力'),
        body: text(
          'A clutch or torque converter couples the engine to the transmission, depending on the design.',
          '依設計不同，離合器或扭力轉換器把引擎與變速箱連接起來。',
        ),
      },
      {
        title: text('Choose a ratio', '選擇傳動比'),
        body: text(
          'A lower gear gives more wheel torque for a given engine torque, while reducing wheel speed relative to engine speed.',
          '在相同引擎扭力下，較低檔位可提供較大的車輪扭力，但車輪轉速相對引擎轉速也較低。',
        ),
      },
      {
        title: text('Deliver to the wheels', '傳到車輪'),
        body: text(
          'The final drive and differential distribute rotation to the drive wheels. The differential allows left and right wheels to turn at different speeds in a corner.',
          '最終傳動與差速器把動力分配給驅動輪。轉彎時，差速器允許左右車輪以不同轉速旋轉。',
        ),
      },
    ],
    takeaway: text(
      'Gears trade rotational speed for torque. They do not create extra power.',
      '齒輪在轉速與扭力之間做交換，不會憑空創造額外功率。',
    ),
    question: text(
      'Why use a low gear when starting uphill?',
      '上坡起步時，為什麼要使用較低的檔位？',
    ),
    options: [
      text(
        'It increases wheel torque for the same engine torque',
        '相同引擎扭力能產生更大的車輪扭力',
      ),
      text('It creates energy', '它能創造能量'),
      text('It removes the need for tire grip', '它能讓輪胎不需要抓地力'),
    ],
    answer: 0,
    explanation: text(
      'A low ratio at the wheels trades speed for torque, helping overcome the load on a hill.',
      '低檔以車輪轉速換取扭力，協助克服上坡的負載。',
    ),
    related: ['engine', 'wheels'],
    anchor: [0.7, 0.65, -0.72],
  },
  {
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
  },
  {
    id: 'steering',
    color: '#5f95aa',
    name: text('Steering', '轉向系統'),
    purpose: text('Points you in a new direction', '改變車輪指向'),
    location: text(
      'From the steering wheel to the front wheels',
      '從方向盤連接到前輪',
    ),
    introduction: text(
      'Steering changes the direction of the front wheels in this car. A rack-and-pinion mechanism converts rotation at the steering wheel into sideways movement that turns the wheels through linkages.',
      '這輛車透過轉向系統改變前輪指向。齒條與小齒輪機構把方向盤的旋轉變成橫向移動，再經連桿讓車輪轉向。',
    ),
    analogy: text(
      'A small gear walking along a toothed ruler: turning the gear makes the ruler slide.',
      '想像小齒輪沿著有齒的尺移動：轉動齒輪，就能讓尺滑動。',
    ),
    steps: [
      {
        title: text('Turn the wheel', '轉動方向盤'),
        body: text(
          'The steering wheel and column transmit the driver’s rotation to a small pinion gear.',
          '方向盤和轉向柱把駕駛的旋轉輸入傳給小齒輪。',
        ),
      },
      {
        title: text('Move the rack', '移動齒條'),
        body: text(
          'The pinion moves a toothed rack sideways. Tie rods connect the rack to the wheel steering arms.',
          '小齒輪帶動有齒的齒條橫向移動。轉向拉桿把齒條連到車輪的轉向臂。',
        ),
      },
      {
        title: text('Follow a curve', '沿彎道行進'),
        body: text(
          'The tires generate sideways force at the road. Steering geometry lets the inside wheel turn more sharply than the outside wheel.',
          '輪胎在路面產生側向力。轉向幾何讓內側車輪比外側車輪轉得更大，以配合不同的轉彎半徑。',
        ),
      },
    ],
    takeaway: text(
      'Power steering reduces the driver’s effort; the tires still need grip to change the car’s path.',
      '動力輔助轉向減少駕駛出力；輪胎仍需要抓地力，才能改變車輛行進方向。',
    ),
    question: text(
      'What does a rack-and-pinion mechanism convert?',
      '齒條與小齒輪機構轉換的是什麼？',
    ),
    options: [
      text('Heat into electricity', '熱變成電'),
      text('Fuel into pressure', '燃料變成壓力'),
      text('Rotation into sideways motion', '旋轉變成橫向移動'),
    ],
    answer: 2,
    explanation: text(
      'The rotating pinion pushes the straight rack sideways, moving the tie rods.',
      '旋轉的小齒輪推動直線齒條橫向移動，帶動轉向拉桿。',
    ),
    related: ['wheels', 'suspension'],
    anchor: [0.05, 1.75, 0.55],
  },
  {
    id: 'battery',
    color: '#b39c42',
    name: text('Battery & electrics', '電瓶與電系'),
    purpose: text(
      'Starts the engine, powers the essentials',
      '啟動引擎、供應電力',
    ),
    location: text('In the engine bay of this model', '這個模型的引擎室內'),
    introduction: text(
      'The low-voltage battery stores electrical energy. In a conventional gasoline car, it supplies the high current needed by the starter motor and supports electrical equipment when the engine is off.',
      '低電壓電瓶儲存電能。在一般汽油車中，它提供啟動馬達所需的大電流，也在引擎停止時供應部分電器。',
    ),
    analogy: text(
      'Like a rechargeable power bank, with a short burst of energy strong enough to get the engine turning.',
      '就像可充電的行動電源，但能在短時間內輸出足夠能量，讓引擎開始轉動。',
    ),
    steps: [
      {
        title: text('Store energy', '儲存能量'),
        body: text(
          'Chemical reactions inside the battery allow electrical energy to be stored and released.',
          '電瓶內部的化學反應讓電能得以儲存與釋放。',
        ),
      },
      {
        title: text('Start the engine', '啟動引擎'),
        body: text(
          'The starter motor uses battery energy to rotate the engine until combustion can sustain its operation.',
          '啟動馬達利用電瓶能量轉動引擎，直到燃燒能讓引擎持續運作。',
        ),
      },
      {
        title: text('Recharge on the move', '行駛中充電'),
        body: text(
          'Once the engine runs, an engine-driven alternator normally powers the electrical system and recharges the battery.',
          '引擎運轉後，由引擎帶動的發電機通常負責供應車上電系並為電瓶充電。',
        ),
      },
    ],
    takeaway: text(
      'This starter battery is different from the large traction battery that propels a battery-electric car.',
      '這種啟動電瓶，與純電動車用來驅動車輛的大型動力電池不同。',
    ),
    question: text(
      'What normally recharges the battery while this gasoline engine runs?',
      '這種汽油引擎運轉時，通常由什麼為電瓶充電？',
    ),
    options: [
      text('The alternator', '發電機'),
      text('The brake caliper', '煞車卡鉗'),
      text('The radiator', '散熱水箱'),
    ],
    answer: 0,
    explanation: text(
      'The alternator converts some engine mechanical power into electrical power.',
      '發電機把部分引擎的機械功率轉換成電功率。',
    ),
    related: ['engine', 'cooling'],
    anchor: [0.8, 1.25, 0.7],
  },
  {
    id: 'cooling',
    color: '#589c9b',
    name: text('Cooling system', '冷卻系統'),
    purpose: text('Keeps heat in balance', '維持合適的工作溫度'),
    location: text(
      'Radiator at the front, coolant passages in the engine',
      '車頭的散熱水箱與引擎內的冷卻通道',
    ),
    introduction: text(
      'Combustion produces more heat than the engine can use for motion. The cooling system carries excess heat away while helping the engine reach and maintain its intended operating temperature.',
      '燃燒產生的熱，只有部分能轉換為動力。冷卻系統帶走多餘熱量，同時協助引擎達到並維持設計的工作溫度。',
    ),
    analogy: text(
      'A moving heat courier: coolant picks up heat at the engine and drops it off at the radiator.',
      '像是運送熱的快遞：冷卻液在引擎吸收熱，再到散熱水箱把熱交出去。',
    ),
    steps: [
      {
        title: text('Pick up heat', '吸收熱量'),
        body: text(
          'A pump circulates coolant through passages around hot engine parts. Heat moves from metal into the coolant.',
          '水泵讓冷卻液流經高溫引擎零件周圍的通道，熱由金屬傳入冷卻液。',
        ),
      },
      {
        title: text('Regulate the flow', '調節流量'),
        body: text(
          'A thermostat regulates flow to the radiator as temperature changes, helping avoid both overcooling and overheating.',
          '節溫器隨溫度變化調節流向散熱水箱的冷卻液，協助避免過冷或過熱。',
        ),
      },
      {
        title: text('Release to the air', '向空氣散熱'),
        body: text(
          'The radiator’s tubes and fins offer a large surface area. Airflow, assisted by a fan when needed, carries heat away.',
          '水箱的管路和散熱片提供大的表面積；氣流與需要時啟動的風扇把熱帶走。',
        ),
      },
    ],
    takeaway: text(
      'Coolant moves heat; it does not make heat disappear. The radiator transfers it to surrounding air.',
      '冷卻液搬運熱，不會讓熱消失；散熱水箱把熱傳給周圍空氣。',
    ),
    question: text(
      'Why does a radiator have many thin fins?',
      '散熱水箱為什麼有很多薄薄的散熱片？',
    ),
    options: [
      text('To generate engine power', '用來產生引擎動力'),
      text(
        'To increase the area available for heat transfer',
        '增加可以傳熱的表面積',
      ),
      text('To store more fuel', '儲存更多燃料'),
    ],
    answer: 1,
    explanation: text(
      'More exposed area helps transfer heat from the radiator to air flowing through it.',
      '更大的外露面積，有助於把水箱的熱傳給流經的空氣。',
    ),
    related: ['engine', 'battery'],
    anchor: [2.05, 0.95, 0],
  },
];
export const getPart = (id?: string) => carParts.find((part) => part.id === id);
export const partLink = (id: PartId) => `#/car-parts/${id}`;
