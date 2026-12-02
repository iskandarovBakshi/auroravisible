import { TOURS_VISIBLE } from '@/lib/config';

export const META_KO = {
  title: '개인정보 처리방침',
  description: 'Aurora Visible가 수집하는 데이터(아주 적습니다)와 그 사용 방식.',
};

export function PrivacyKo() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">개인정보 처리방침</h1>
      <p>
        <em>2026년 10월 16일부터 적용됩니다.</em> 이 사이트는 여러분의 데이터를 최대한
        필요로 하지 않도록 만들어졌습니다. 계정도, 가입 양식도 없으며, 사이트 자체는
        쿠키를 전혀 설정하지 않습니다.
      </p>

      <h2>수집하는 것</h2>
      <p>
        <strong>익명 사용 통계.</strong> 쿠키를 쓰지 않는 프라이버시 중심 서비스인
        Plausible Analytics를 사용합니다. 쿠키나 영구 식별자 없이, 사이트 간 추적도
        없이 페이지 조회수와 유입 경로를 집계 데이터로만 기록합니다. 이 데이터로
        여러분을 식별할 수는 없습니다.
      </p>
      <p>
        <strong>서버 로그.</strong> 이 사이트는 Cloudflare를 통해 제공되며, Cloudflare는
        여느 호스팅 업체와 마찬가지로 페이지 전송과 악용 방지를 위해 IP 주소와 요청
        메타데이터를 처리합니다.
      </p>

      <h2>제3자 콘텐츠</h2>
      <p>
        일부 여행지 페이지에는 YouTube의 개인정보 보호 강화 플레이어
        (youtube-nocookie.com)를 통해 실시간 웹캠이 삽입되어 있습니다. 삽입된 스트림을
        재생하면 YouTube가{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Google 개인정보처리방침
        </a>
        에 따라 데이터를 처리할 수 있습니다.
      </p>
      {TOURS_VISIBLE && (
        <p>
          투어 업체(Viator, GetYourGuide 등)로 연결되는 링크에는 파트너 태그가 붙어 있어,
          해당 플랫폼은 방문이 이 사이트에서 왔다는 것을 알 수 있습니다. 사이트를 떠난
          뒤에는 각 업체의 개인정보 처리방침이 적용됩니다. 제휴 링크가 작동하는 방식은{' '}
          <a href="/ko/terms">이용약관</a>도 참고해 주세요.
        </p>
      )}

      <h2>하지 않는 것</h2>
      <p>
        개인 데이터를 판매하거나 공유하지 않고, 광고 추적기를 운영하지 않으며, 쿠키를
        설정하지 않고, 방문자를 프로파일링하지 않으며, 위에 설명한 것 외의 어떤 정보도
        수집하지 않습니다.
      </p>

      <h2>문의</h2>
      <p>
        이 방침에 대한 질문은 <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>으로
        보내 주세요.
      </p>
      <p>
        이 방침이 변경되면, 새 버전이 변경된 적용일과 함께 이 페이지에 게시됩니다.
      </p>
    </section>
  );
}
