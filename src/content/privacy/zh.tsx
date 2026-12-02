import { TOURS_VISIBLE } from '@/lib/config';

export const META_ZH = {
  title: '隐私政策',
  description: 'Aurora Visible 收集哪些数据（非常少），以及这些数据如何使用。',
};

export function PrivacyZh() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">隐私政策</h1>
      <p>
        <em>自2026年10月16日起生效。</em>本站在设计上尽可能少地依赖你的数据：没有账户，
        没有注册表单，网站本身也不设置任何 Cookie。
      </p>

      <h2>我们收集什么</h2>
      <p>
        <strong>匿名使用统计。</strong>我们使用 Plausible Analytics——一项无 Cookie、
        注重隐私的服务。它在不使用 Cookie、不使用持久标识符、也不跨站追踪你的前提下，
        记录汇总的页面浏览量和来源。我们无法据此识别你的身份。
      </p>
      <p>
        <strong>服务器日志。</strong>本站由 Cloudflare 提供服务，它会处理 IP 地址和请求
        元数据，用于分发页面和防范滥用——任何托管服务商都会这样做。
      </p>

      <h2>第三方内容</h2>
      <p>
        部分目的地页面通过 YouTube 的隐私增强播放器（youtube-nocookie.com）嵌入了实时
        摄像头。如果你播放嵌入的直播，YouTube 可能会根据{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Google 的隐私政策
        </a>
        处理数据。
      </p>
      {TOURS_VISIBLE && (
        <p>
          指向旅游运营商（如 Viator 或 GetYourGuide）的链接带有合作伙伴标签，以便这些
          平台知道访问来自本站。一旦你离开本站，就适用它们各自的隐私政策。关于联盟链接的
          运作方式，另请参阅<a href="/zh/terms">使用条款</a>。
        </p>
      )}

      <h2>我们不做什么</h2>
      <p>
        我们不出售或共享个人数据，不投放广告追踪器，不设置 Cookie，不对访问者进行画像，
        也不收集上述内容之外的任何信息。
      </p>

      <h2>联系方式</h2>
      <p>
        关于本政策的问题：<a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>。
      </p>
      <p>
        如果本政策有变更，新版本将连同更新后的生效日期一并发布在此页面。
      </p>
    </section>
  );
}
