import { TOURS_VISIBLE } from '@/lib/config';

export const META_ZH = {
  title: '关于本站',
  description: '谁在运营Aurora Visible，以及它为什么存在。',
};

export function AboutZh() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">关于这个网站</h1>
      <p>
        极光应用大多是为空间天气爱好者打造的：Kp指数、太阳风速度、磁力计曲线。
        而旅行者的问题更简单——<em>我到底能不能看到？</em>——诚实的答案既取决于太阳，
        也同样取决于云、黑暗和月亮。这个网站的存在，就是为了对人们真正会飞去的那些
        地方，把这一个问题答清楚。
      </p>
      <p>
        本站由一个人建造和运营。评分根据NOAA、GFZ和Open-Meteo的公开数据计算，
        公式在<a href="/zh/methodology">算法说明页</a>上完整公开。
        {TOURS_VISIBLE &&
          '部分行程链接可能带来佣金；它们按口碑和实用性挑选，绝不会挪动任何一个评分。'}
      </p>
      <p>
        遇到过评分和天空对不上的夜晚？这样的反馈真的能改进校准——公式的常数是公开的，
        并会根据真实的夜晚不断调整。
      </p>
    </section>
  );
}
