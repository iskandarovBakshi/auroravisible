import { TOURS_VISIBLE } from '@/lib/config';

export const META_ZH_HANT = {
  title: '隱私權政策',
  description: 'Aurora Visible 收集哪些資料（非常少），以及這些資料如何使用。',
};

export function PrivacyZhHant() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">隱私權政策</h1>
      <p>
        <em>自2026年10月16日起生效。</em>本站在設計上盡可能少地依賴你的資料：沒有帳號，
        沒有註冊表單，網站本身也不設定任何 Cookie。
      </p>

      <h2>我們收集什麼</h2>
      <p>
        <strong>匿名使用統計。</strong>我們使用 Plausible Analytics——一項不用 Cookie、
        注重隱私的服務。它在不使用 Cookie、不使用永久識別碼、也不跨網站追蹤你的前提下，
        記錄彙總的頁面瀏覽量和來源。我們無法據此識別你的身分。
      </p>
      <p>
        <strong>伺服器記錄。</strong>本站由 Cloudflare 提供服務，它會處理 IP 位址和請求
        中繼資料，用於傳送頁面和防範濫用——任何主機代管服務商都會這樣做。
      </p>

      <h2>第三方內容</h2>
      <p>
        部分目的地頁面透過 YouTube 的隱私強化播放器（youtube-nocookie.com）嵌入了即時
        攝影機畫面。如果你播放嵌入的直播，YouTube 可能會依{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Google 的隱私權政策
        </a>
        處理資料。
      </p>
      {TOURS_VISIBLE && (
        <p>
          指向旅遊業者（如 Viator 或 GetYourGuide）的連結帶有合作夥伴標籤，讓這些
          平台知道訪問來自本站。一旦你離開本站，就適用它們各自的隱私權政策。關於聯盟連結的
          運作方式，另請參閱<a href="/zh-Hant/terms">使用條款</a>。
        </p>
      )}

      <h2>我們不做什麼</h2>
      <p>
        我們不出售或分享個人資料，不投放廣告追蹤器，不設定 Cookie，不對訪客建立個人輪廓，
        也不收集上述內容以外的任何資訊。
      </p>

      <h2>聯絡方式</h2>
      <p>
        關於本政策的問題：<a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>。
      </p>
      <p>
        如果本政策有變更，新版本將連同更新後的生效日期一併發布在此頁面。
      </p>
    </section>
  );
}
