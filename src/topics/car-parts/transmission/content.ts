import { text, type CarPart } from '../types.ts';

const part: CarPart = {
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
};

export default part;
