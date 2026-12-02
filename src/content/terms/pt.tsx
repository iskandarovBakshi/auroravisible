import { TOURS_VISIBLE } from '@/lib/config';

export const META_PT = {
  title: 'Termos de Utilização',
  description: 'Os termos que se aplicam quando usa o Aurora Visible.',
};

export function TermsPt() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">Termos de utilização</h1>
      <p>
        <em>Em vigor desde 12 de outubro de 2026.</em> Ao usar o auroravisible.com, aceita estes
        termos. São curtos, porque o site é simples: mostra estimativas de visibilidade da aurora
        boreal para destinos de viagem.
      </p>

      <h2>As previsões são estimativas, não promessas</h2>
      <p>
        Cada pontuação, veredicto e gráfico neste site é uma estimativa probabilística, calculada
        a partir de dados públicos de meteorologia espacial e do estado do tempo. A aurora é
        imprevisível por natureza: uma pontuação alta não garante que a vai ver, e uma pontuação
        baixa não garante que não a verá. A forma como as pontuações são calculadas está
        documentada abertamente na <a href="/pt/methodology">página de metodologia</a>.
      </p>
      <p>
        Não trate as previsões como aconselhamento profissional. As decisões que tomar com base
        nelas — reservar viagens ou tours, ou deslocar-se por sua conta e risco — são apenas
        suas, e não aceitamos qualquer responsabilidade por custos, perdas ou desilusões daí
        resultantes. O site e o seu conteúdo são fornecidos &quot;tal como estão&quot;, sem
        garantias de qualquer tipo, e podem estar incorretos, atrasados ou indisponíveis a
        qualquer momento.
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>Ligações de afiliados</h2>
          <p>
            Algumas ligações para operadores turísticos podem render a este site uma comissão, sem
            custo adicional para si. Os tours são escolhidos pelas avaliações e pela utilidade, e as
            comissões nunca influenciam uma pontuação ou um veredicto. As reservas acontecem
            inteiramente na plataforma do operador, segundo os termos dele.
          </p>
        </>
      )}

      <h2>Fontes de dados</h2>
      <p>
        Os dados de meteorologia espacial vêm da NOAA SWPC e do GFZ Potsdam; os dados
        meteorológicos vêm do Open-Meteo. Este site não é afiliado a nenhuma dessas entidades nem
        é endossado por elas, e os dados delas continuam sujeitos aos respetivos termos.
      </p>

      <h2>Conteúdo</h2>
      <p>
        O texto, o design e a apresentação das pontuações pertencem ao operador do site. Pode
        ligar para qualquer página e citar excertos razoáveis com atribuição; por favor, não
        republique páginas inteiras nem faça scraping do site a um ritmo que o perturbe.
      </p>

      <h2>Alterações e contacto</h2>
      <p>
        Estes termos podem ser atualizados; a versão atual está sempre neste endereço. Dúvidas:{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>. Veja também a{' '}
        <a href="/pt/privacy">política de privacidade</a>.
      </p>
    </section>
  );
}
