import type { ScoreGuideCopy } from '../guideBands';

export const zh: ScoreGuideCopy = {
  heading: '看到评分之后怎么办',
  intro: '数字告诉你看到极光的可能性有多大。下面告诉你该怎么做。',
  bands: {
    go: {
      range: '8–10',
      title: '马上出发',
      body: '一小时内出门。远离城镇灯光，给眼睛15分钟适应黑暗，然后望向北方。手机开夜景模式，曝光约3秒。',
    },
    'head-out': {
      range: '6–8',
      title: '出门去看',
      body: '机会不错。在最佳时段开始前赶到暗处，穿暖和些，准备好久等。',
    },
    ready: {
      range: '4–6',
      title: '随时待命',
      body: '有可能。靴子放在门口，一小时后再看一次。极光活动常常突然爆发。',
    },
    glance: {
      range: '2–4',
      title: '往窗外看看',
      body: '希望不大。最佳时段往窗外看一眼就好，不值得专程开车跑远。',
    },
    rest: {
      range: '0–2',
      title: '今晚休息',
      body: '今晚没戏。看看未来七夜，找个更好的晚上。',
    },
  },
  reasonsHeading: '如果有因素在拖后腿',
  reasons: {
    sky: {
      title: '云',
      body: '去追云缝。查一下云图，往最晴朗的方向开。开出50公里，整晚可能就不一样了。',
    },
    darkness: {
      title: '天不够黑',
      body: '离极昼季节太近，或者黑夜太短。今晚没办法补救，不如把行程安排在夜晚更长的时节。',
    },
    geomagnetic: {
      title: '太阳很安静',
      body: '耐心等等。活动可能几小时内就增强，机会最大的时候通常在当地午夜前后。',
    },
    moon: {
      title: '月光太亮',
      body: '强烈的极光照样能看到。背对月亮，拍照时让月光把景物照亮。',
    },
  },
  tonightChip: '今晚',
};
