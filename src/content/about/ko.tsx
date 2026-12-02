import { TOURS_VISIBLE } from '@/lib/config';

export const META_KO = {
  title: '소개',
  description: 'Aurora Visible는 누가, 왜 운영하는가.',
};

export function AboutKo() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">이 사이트에 대하여</h1>
      <p>
        오로라 앱들은 우주 기상 마니아를 위해 만들어져 있습니다: Kp 지수, 태양풍 속도,
        자력계 그래프. 여행자의 질문은 훨씬 단순합니다 — <em>그래서, 정말 보이나요?</em> —
        그리고 정직한 답은 태양만큼이나 구름과 어둠과 달에 달려 있습니다. 이 사이트는
        사람들이 실제로 찾아가는 장소들에 대해 그 하나의 질문에 명쾌하게 답하기 위해
        존재합니다.
      </p>
      <p>
        이 사이트는 한 사람이 만들고 운영합니다. 점수는 NOAA, GFZ, Open-Meteo의 공개
        데이터로부터, <a href="/ko/methodology">산출 방식 페이지</a>에 전문이 공개된
        공식으로 계산됩니다.
        {TOURS_VISIBLE &&
          ' 일부 투어 링크에서 수수료를 받을 수 있지만, 링크는 후기와 유용성을 기준으로 고르며 점수를 움직이는 일은 결코 없습니다.'}
      </p>
      <p>
        점수와 실제 하늘이 어긋난 밤을 겪으셨나요? 그 피드백은 보정을 실제로
        개선합니다 — 공식의 상수는 공개되어 있고, 진짜 밤하늘에 맞춰 계속 조정됩니다.
      </p>
    </section>
  );
}
