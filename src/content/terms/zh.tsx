import { TOURS_VISIBLE } from '@/lib/config';

export const META_ZH = {
  title: '使用条款',
  description: '使用 Aurora Visible 时适用的条款。',
};

export function TermsZh() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">使用条款</h1>
      <p>
        <em>自2026年10月12日起生效。</em>使用 auroravisible.com 即表示你同意这些条款。
        条款很短，因为网站本身很简单：它只为旅行目的地展示极光可见度的估算。
      </p>

      <h2>预报是估算，不是承诺</h2>
      <p>
        本站的每一个评分、结论和图表，都是根据公开的空间天气和气象数据计算出的概率性
        估算。极光本质上不可预测：高分不保证你一定能看到，低分也不保证你一定看不到。
        评分的计算方式在<a href="/zh/methodology">评分方法页</a>上完整公开。
      </p>
      <p>
        请勿把预报当作专业建议。你基于预报做出的决定——预订行程、旅游项目或出行，
        风险自负——完全由你自己承担，对于由此产生的费用、损失或失望，我们概不负责。
        本站及其内容按&quot;现状&quot;提供，不附带任何形式的保证，并可能随时出现不准确、
        延迟或无法访问的情况。
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>联盟链接</h2>
          <p>
            指向旅游运营商的部分链接可能为本站带来佣金，而你无需支付任何额外费用。旅游项目
            依据评价和实用性挑选，佣金绝不会影响任何评分或结论。预订完全在运营商自己的平台
            上、按其自身条款进行。
          </p>
        </>
      )}

      <h2>数据来源</h2>
      <p>
        空间天气数据来自 NOAA SWPC 和 GFZ Potsdam；气象数据来自 Open-Meteo。本站与
        上述任何机构均无关联，也未获其认可，相关数据仍受其各自条款约束。
      </p>

      <h2>内容</h2>
      <p>
        本站的文字、设计和评分呈现方式归网站运营者所有。你可以链接到任何页面，并在注明
        出处的前提下引用合理篇幅的内容；请勿整页转载，也请勿以干扰性的频率抓取本站。
      </p>

      <h2>变更与联系方式</h2>
      <p>
        这些条款可能会更新；最新版本始终位于本地址。如有疑问：{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>。另请参阅
        <a href="/zh/privacy">隐私政策</a>。
      </p>
    </section>
  );
}
