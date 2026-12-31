import { text, type CarPart } from '../types.ts';

const part: CarPart = {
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
};

export default part;
