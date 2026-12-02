import { TOURS_VISIBLE } from '@/lib/config';

export const META_JA = {
  title: 'プライバシーポリシー',
  description: 'Aurora Visibleが収集するデータ（ごくわずかです）と、その使われ方について。',
};

export function PrivacyJa() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">プライバシーポリシー</h1>
      <p>
        <em>2026年10月16日発効。</em>このサイトは、あなたのデータをできるだけ必要としない
        設計になっています。アカウントも登録フォームもなく、サイト自体はCookieを一切
        設定しません。
      </p>

      <h2>収集するもの</h2>
      <p>
        <strong>匿名の利用統計。</strong>Cookieを使わないプライバシー重視のサービスである
        Plausible Analyticsを利用しています。Cookieや永続的な識別子を使わず、サイトを
        またいだ追跡も行わずに、ページビューと参照元を集計データとして記録します。
        このデータから個人を特定することはできません。
      </p>
      <p>
        <strong>サーバーログ。</strong>このサイトはCloudflareから配信されており、他の
        ホスティングと同様に、ページの配信と不正利用への対策のためにIPアドレスとリクエスト
        のメタデータが処理されます。
      </p>

      <h2>第三者のコンテンツ</h2>
      <p>
        一部の目的地ページでは、YouTubeのプライバシー強化モードのプレーヤー
        （youtube-nocookie.com）経由でライブカメラを埋め込んでいます。埋め込まれた
        ストリームを再生すると、YouTubeが
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Googleのプライバシーポリシー
        </a>
        に基づいてデータを処理する場合があります。
      </p>
      {TOURS_VISIBLE && (
        <p>
          ツアー事業者（ViatorやGetYourGuideなど）へのリンクにはパートナータグが付いており、
          訪問がこのサイト経由であることが各プラットフォームに伝わります。サイトを離れた後は、
          それぞれのプライバシーポリシーが適用されます。アフィリエイトリンクの仕組みに
          ついては<a href="/ja/terms">利用規約</a>もご覧ください。
        </p>
      )}

      <h2>行わないこと</h2>
      <p>
        個人データの販売や共有、広告トラッカーの設置、Cookieの設定、訪問者の
        プロファイリング、および上記以外のいかなる情報の収集も行いません。
      </p>

      <h2>お問い合わせ</h2>
      <p>
        このポリシーに関するご質問は<a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>まで。
      </p>
      <p>
        このポリシーが変更される場合は、新しい発効日とともに新しい版をこのページに
        掲載します。
      </p>
    </section>
  );
}
