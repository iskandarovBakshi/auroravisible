import type { ScoreGuideCopy } from '../guideBands';

export const zhHant: ScoreGuideCopy = {
  heading: '看到評分後該怎麼做',
  intro: '數字告訴你看到極光的機會有多大。以下是接下來該做的事。',
  bands: {
    go: {
      range: '8–10',
      title: '馬上出發',
      body: '一小時內出門。遠離市區燈光，讓眼睛花 15 分鐘適應黑暗，再望向北方。手機開夜間模式，曝光大約 3 秒。',
    },
    'head-out': {
      range: '6–8',
      title: '出門去看',
      body: '機會不錯。在最佳時段開始前抵達暗處，穿暖一點，準備久等。',
    },
    ready: {
      range: '4–6',
      title: '隨時準備',
      body: '有機會。靴子放在門口，一小時後再看一次。極光活動常常突然爆發。',
    },
    glance: {
      range: '2–4',
      title: '往窗外看看',
      body: '機會不大。最佳時段往窗外瞄一眼就好，不值得特地開車跑遠。',
    },
    rest: {
      range: '0–2',
      title: '今晚好好休息',
      body: '今晚沒希望了。看看接下來的七個夜晚，找個更好的晚上。',
    },
  },
  reasonsHeading: '如果有因素在扯後腿',
  reasons: {
    sky: {
      title: '雲',
      body: '去追雲縫。查一下雲圖，往最晴朗的方向開。開個 50 公里，整晚可能就完全不同。',
    },
    darkness: {
      title: '天色不夠暗',
      body: '太接近永晝季節，或是天黑的時間太短。今晚沒辦法改變，不如把行程排在夜晚更長的時節。',
    },
    geomagnetic: {
      title: '太陽很安靜',
      body: '耐心等待。活動可能在幾小時內轉強，機會最大的時候通常在當地午夜前後。',
    },
    moon: {
      title: '月光太亮',
      body: '強烈的極光還是看得到。背對月亮，拍照時讓月光把景物照亮。',
    },
  },
  tonightChip: '今晚',
};
