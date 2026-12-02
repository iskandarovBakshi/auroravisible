import { TOURS_VISIBLE } from '@/lib/config';

export const META_ZH_HANT = {
  title: '使用條款',
  description: '使用 Aurora Visible 時適用的條款。',
};

export function TermsZhHant() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">使用條款</h1>
      <p>
        <em>自2026年10月12日起生效。</em>使用 auroravisible.com 即表示你同意這些條款。
        條款很短，因為網站本身很簡單：它只為旅行目的地呈現極光可見度的估算。
      </p>

      <h2>預報是估算，不是承諾</h2>
      <p>
        本站的每一個評分、結論和圖表，都是根據公開的太空天氣和氣象資料計算出的機率性
        估算。極光本質上不可預測：高分不保證你一定看得到，低分也不保證你一定看不到。
        評分的計算方式在<a href="/zh-Hant/methodology">評分方法頁</a>上完整公開。
      </p>
      <p>
        請勿把預報當作專業建議。你基於預報做出的決定——預訂行程、旅遊行程或出行，
        風險自負——完全由你自己承擔，對於由此產生的費用、損失或失望，我們概不負責。
        本站及其內容按「現狀」提供，不附帶任何形式的保證，並可能隨時出現不準確、
        延遲或無法存取的情況。
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>聯盟連結</h2>
          <p>
            指向旅遊業者的部分連結可能為本站帶來佣金，而你無需支付任何額外費用。行程
            依據評價和實用性挑選，佣金絕不會影響任何評分或結論。預訂完全在業者自己的平台
            上、按其自身條款進行。
          </p>
        </>
      )}

      <h2>資料來源</h2>
      <p>
        太空天氣資料來自 NOAA SWPC 和 GFZ Potsdam；氣象資料來自 Open-Meteo。本站與
        上述任何機構均無關聯，也未獲其認可，相關資料仍受其各自條款約束。
      </p>

      <h2>內容</h2>
      <p>
        本站的文字、設計和評分呈現方式歸網站經營者所有。你可以連結到任何頁面，並在註明
        出處的前提下引用合理篇幅的內容；請勿整頁轉載，也請勿以干擾性的頻率抓取本站。
      </p>

      <h2>變更與聯絡方式</h2>
      <p>
        這些條款可能會更新；最新版本始終位於本網址。如有疑問：{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>。另請參閱
        <a href="/zh-Hant/privacy">隱私權政策</a>。
      </p>
    </section>
  );
}
