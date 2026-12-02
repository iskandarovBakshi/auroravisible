import { TOURS_VISIBLE } from '@/lib/config';

export const META_JA = {
  title: 'このサイトについて',
  description: 'Aurora Visibleの運営者と、このサイトが存在する理由。',
};

export function AboutJa() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">このサイトについて</h1>
      <p>
        オーロラアプリは宇宙天気マニアのために作られています：Kp指数、太陽風速度、
        磁力計のグラフ。旅行者の質問はもっとシンプルです——
        <em>実際に見えるの？</em>——そして正直な答えは、太陽と同じくらい雲と暗さと月に
        左右されます。このサイトは、人々が実際に旅する場所について、その一つの質問に
        明快に答えるために存在します。
      </p>
      <p>
        このサイトは一人で作り、一人で運営しています。スコアはNOAA、GFZ、Open-Meteoの
        公開データから、<a href="/ja/methodology">算出方法のページ</a>に全文公開された
        計算式で算出されています。
        {TOURS_VISIBLE &&
          '一部のツアーリンクから手数料を得る場合がありますが、リンクはレビューと有用性で選んでおり、スコアを動かすことは決してありません。'}
      </p>
      <p>
        スコアと実際の空が食い違った夜に出会いましたか？そのフィードバックは較正を
        本当に改善します——計算式の定数は公開されており、実際の夜に合わせて調整されて
        いきます。
      </p>
    </section>
  );
}
