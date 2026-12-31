import { text, type CarPart } from '../types.ts';

const part: CarPart = {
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
};

export default part;
