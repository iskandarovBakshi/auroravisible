import { TOURS_VISIBLE } from '@/lib/config';

export const META_ZH_HANT = {
  title: '關於本站',
  description: '誰在經營 Aurora Visible，以及它為什麼存在。',
};

export function AboutZhHant() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">關於這個網站</h1>
      <p>
        極光應用程式多半是為太空天氣愛好者打造的：Kp 指數、太陽風速度、磁力計曲線。
        旅行者的問題更簡單——<em>我到底看不看得到？</em>——而誠實的答案，取決於雲、
        黑暗和月亮的程度，不亞於太陽。這個網站的存在，就是為了針對人們真正會飛去的
        那些地方，把這一個問題答得明明白白。
      </p>
      <p>
        本站由一個人打造和經營。評分根據 NOAA、GFZ 和 Open-Meteo 的公開資料計算，
        公式在<a href="/zh-Hant/methodology">評分方法頁</a>上完整公開。
        {TOURS_VISIBLE &&
          '部分行程連結可能帶來佣金；它們依評價和實用性挑選，絕不會動到任何一個評分。'}
      </p>
      <p>
        遇過評分和天空對不上的夜晚嗎？這樣的回饋真的能改進校準——公式的常數是公開的，
        並會根據真實的夜晚持續調整。
      </p>
    </section>
  );
}
