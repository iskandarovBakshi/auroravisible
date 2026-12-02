import { TOURS_VISIBLE } from '@/lib/config';

export const META_PT = {
  title: 'Política de Privacidade',
  description: 'Que dados o Aurora Visible recolhe (muito poucos) e como são usados.',
};

export function PrivacyPt() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">Política de privacidade</h1>
      <p>
        <em>Em vigor desde 16 de outubro de 2026.</em> Este site foi construído para precisar do
        mínimo possível dos seus dados: não há contas, não há formulários de registo e o próprio
        site não define cookies.
      </p>

      <h2>O que recolhemos</h2>
      <p>
        <strong>Estatísticas de utilização anónimas.</strong> Usamos o Plausible Analytics, um
        serviço sem cookies e centrado na privacidade. Regista visualizações de página e origens
        de tráfego de forma agregada — sem cookies, sem identificadores persistentes e sem o
        seguir entre sites. Não conseguimos identificá-lo a partir desses dados.
      </p>
      <p>
        <strong>Registos do servidor.</strong> O site é servido pela Cloudflare, que processa
        endereços IP e metadados dos pedidos para entregar as páginas e proteger contra abusos,
        como qualquer alojamento faz.
      </p>

      <h2>Conteúdo de terceiros</h2>
      <p>
        Algumas páginas de destinos incorporam webcams em direto através do leitor de privacidade
        reforçada do YouTube (youtube-nocookie.com). Se reproduzir uma transmissão incorporada, o
        YouTube pode processar dados ao abrigo da{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          política de privacidade da Google
        </a>
        .
      </p>
      {TOURS_VISIBLE && (
        <p>
          As ligações para operadores turísticos (como Viator ou GetYourGuide) incluem uma etiqueta
          de parceiro, para que essas plataformas saibam que a visita veio deste site. Depois de
          sair, aplicam-se as políticas de privacidade deles. Veja também os{' '}
          <a href="/pt/terms">termos de utilização</a> para saber como funcionam as ligações de
          afiliados.
        </p>
      )}

      <h2>O que não fazemos</h2>
      <p>
        Não vendemos nem partilhamos dados pessoais, não usamos rastreadores de publicidade, não
        definimos cookies, não traçamos perfis de visitantes nem recolhemos qualquer informação
        além da descrita acima.
      </p>

      <h2>Contacto</h2>
      <p>
        Dúvidas sobre esta política: <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
      </p>
      <p>
        Se esta política mudar, a nova versão será publicada aqui com a data de entrada em vigor
        atualizada.
      </p>
    </section>
  );
}
