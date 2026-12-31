import { text, type CarPart } from '../types.ts';

const part: CarPart = {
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
};

export default part;
