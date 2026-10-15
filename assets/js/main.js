/**
 * VIVAENF GINECOLOGIA — JAVASCRIPT PRINCIPAL
 * Projeto Acadêmico de Enfermagem em Saúde da Mulher
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initArticlesSystem();
  initHealthCategoriesSystem();
  initAccordion();
  initContactForm();
  initYear();
});

/* ==========================================================================
   1. Database de Artigos Educativos
   ========================================================================== */
const ARTICLES_DATA = [
  {
    id: 'como-cuidar-da-saude-ginecologica',
    title: 'Como cuidar da saúde ginecológica? Guia prático de prevenção e rotina',
    category: 'Saúde Ginecológica',
    categorySlug: 'ginecologia',
    readTime: '5 min de leitura',
    image: 'assets/images/consultation-photo.jpg',
    summary: 'A consulta ginecológica e de enfermagem vai muito além de tratar sintomas: trata-se de criar um vínculo de acolhimento, escuta e prevenção contínua.',
    content: `
      <p class="lead">Cuidar da saúde ginecológica é um ato de respeito e conexão com o próprio corpo em todas as idades, desde a adolescência até a pós-menopausa.</p>
      
      <h3>A importância da consulta de Enfermagem e Ginecológica</h3>
      <p>Muitas mulheres buscam atendimento apenas na presença de dores intensas, corrimentos atípicos ou irregularidades severas. No entanto, a consulta preventiva regular tem como meta principal o diagnóstico precoce e a promoção de hábitos saudáveis.</p>
      <p>Na Atenção Primária à Saúde (SUS), o profissional de Enfermagem capacitado realiza a consulta de saúde da mulher, oferecendo espaço seguro para tirar dúvidas, orientar sobre métodos de barreira, coletar o exame citopatológico (Papanicolau) e solicitar exames complementares de rotina.</p>

      <h3>Pilares fundamentais do autocuidado íntimo</h3>
      <ul>
        <li><strong>Higiene consciente:</strong> Lavagem suave apenas da região vulvar externa com água e sabonete neutro; a vagina é um canal autolimpante com flora protetora própria de bacilos de Döderlein.</li>
        <li><strong>Roupas respiráveis:</strong> Priorizar peças íntimas de algodão e evitar passar longos períodos com roupas úmidas de praia ou academia.</li>
        <li><strong>Acompanhamento do ciclo:</strong> Observar regularidade menstrual, intensidade de fluxo e sintomas associados (como cólicas ou cefaleias).</li>
        <li><strong>Rastreamento preventivo:</strong> Realização do preventivo do colo uterino conforme a faixa etária preconizada pelas diretrizes do Ministério da Saúde.</li>
      </ul>

      <h3>Quando procurar atendimento imediato?</h3>
      <p>Procure a Unidade Básica de Saúde ou seu serviço de referência caso note sangramentos fora do período menstrual, dor pélvica persistente, corrimentos com odor forte ou alteração na coloração acompanhada de coceira e ardor.</p>
    `,
    references: [
      'Ministério da Saúde (Brasil). Protocolos da Atenção Básica: Saúde das Mulheres. Instituto Sírio-Libanês de Ensino e Pesquisa. Brasília: Ministério da Saúde, 2016.',
      'Federação Brasileira das Associações de Ginecologia e Obstetrícia (FEBRASGO). Manual de Orientação em Trato Genital Inferior. 2021.',
      'Conselho Federal de Enfermagem (COFEN). Resolução nº 704/2022 - Atuação da Enfermagem na Saúde da Mulher.'
    ]
  },
  {
    id: 'por-que-acompanhamento-preventivo-importante',
    title: 'Por que o acompanhamento preventivo é indispensável?',
    category: 'Prevenção e Exames',
    categorySlug: 'prevencao',
    readTime: '6 min de leitura',
    image: 'assets/images/wellness-photo.jpg',
    summary: 'Entenda como o exame preventivo citopatológico (Papanicolau) e o rastreamento do HPV salvam vidas ao identificar alterações celulares antes que se tornem lesões graves.',
    content: `
      <p class="lead">O câncer do colo do útero é uma das neoplasias mais preveníveis do mundo quando há adesão ao rastreamento precoce e à vacinação contra o HPV.</p>

      <h3>O que é o exame citopatológico (Papanicolau)?</h3>
      <p>O exame citopatológico é um teste rápido, simples e praticamente indolor que recolhe uma pequena amostra de células do colo uterino. Seu objetivo primordial não é detectar câncer avançado, mas sim identificar lesões pré-cancerosas (displasias) que, quando tratadas precocemente, têm quase 100% de probabilidade de cura.</p>

      <h3>Quem deve realizar e com qual frequência?</h3>
      <p>De acordo com as diretrizes do Instituto Nacional de Câncer (INCA) e do Ministério da Saúde do Brasil:</p>
      <ul>
        <li><strong>Público-alvo:</strong> Mulheres e pessoas com colo do útero com idade entre 25 e 64 anos que já iniciaram atividade sexual.</li>
        <li><strong>Periodicidade:</strong> Os dois primeiros exames devem ser realizados com intervalo de um ano. Se ambos apresentarem resultados normais, os exames subsequentes passam a ser trienais (a cada 3 anos).</li>
      </ul>

      <h3>Vacinação contra o HPV: proteção primária</h3>
      <p>O Papilomavírus Humano (HPV) é o principal agente causador do câncer de colo uterino. O Sistema Único de Saúde (SUS) disponibiliza gratuitamente a vacina quadrivalente para meninas e meninos de 9 a 14 anos, além de grupos especiais (imunossuprimidos e vítimas de violência sexual).</p>
    `,
    references: [
      'Instituto Nacional de Câncer (INCA). Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero. 2ª ed. Rio de Janeiro: INCA, 2016.',
      'Organização Mundial da Saúde (OMS). Estratégia global para acelerar a eliminação do câncer do colo do útero como problema de saúde pública. 2020.',
      'Cadernos de Atenção Básica, nº 26: Rastreamento. Ministério da Saúde, Brasília-DF.'
    ]
  },
  {
    id: 'entenda-melhor-o-ciclo-menstrual',
    title: 'Entenda melhor o ciclo menstrual: fases, hormônios e sinais do corpo',
    category: 'Ciclo Menstrual',
    categorySlug: 'ciclo',
    readTime: '7 min de leitura',
    image: 'assets/images/article-ciclo.jpg',
    summary: 'A menstruação é apenas uma das fases do ciclo. Conheça as etapas folicular, ovulatória e lútea e compreenda as oscilações naturais de humor, energia e disposição.',
    content: `
      <p class="lead">Conhecer o próprio ciclo menstrual é uma ferramenta potente de autonomia corporal, autoconhecimento e monitoramento da saúde reprodutiva e endócrina.</p>

      <h3>As 4 fases do ciclo menstrual</h3>
      <p>Um ciclo saudável dura tipicamente entre 21 e 35 dias (com média de 28 dias), contado a partir do primeiro dia da menstruação até o dia anterior à menstruação seguinte:</p>
      
      <ul>
        <li><strong>1. Fase Menstrual (dias 1 a 5 aprox.):</strong> Descamação do endométrio devido à queda de estrogênio e progesterona. O corpo pede desaceleração, repouso e hidratação.</li>
        <li><strong>2. Fase Folicular / Proliferativa (dias 6 a 13 aprox.):</strong> Sob influência do hormônio FSH, novos folículos amadurecem nos ovários e a produção de estrogênio se eleva gradativamente, promovendo renovação de disposição e energia.</li>
        <li><strong>3. Fase Ovulatória (em torno do dia 14):</strong> Pico do hormônio LH provocando a liberação do óvulo maduro. O muco cervical torna-se transparente e elástico (aspecto de clara de ovo), facilitando a mobilidade dos espermatozoides.</li>
        <li><strong>4. Fase Lútea (dias 15 a 28 aprox.):</strong> O folículo transformado em corpo lúteo secreta progesterona, preparando o útero para uma eventual gestação. Caso não haja fecundação, os níveis hormonais regridem, reiniciando o ciclo.</li>
      </ul>

      <h3>Quando a cólica deixa de ser normal?</h3>
      <p>Desconfortos leves nos primeiros dias da menstruação são frequentes. No entanto, cólicas incapacitantes que não cedem com medicação básica, dor profunda durante a relação sexual ou dores pélvicas fora do período menstrual exigem investigação médica especializada para condições como endometriose e adenomiose.</p>
    `,
    references: [
      'Guyton & Hall. Tratado de Fisiologia Médica. 14ª ed. Rio de Janeiro: Elsevier.',
      'Federação Brasileira das Associações de Ginecologia e Obstetrícia (FEBRASGO). Fisiologia do Ciclo Menstrual e Distúrbios Menstruais. 2022.',
      'Ministério da Saúde. Manual de Atenção à Saúde do Adolescente. Brasília, DF.'
    ]
  },
  {
    id: 'mitos-e-verdades-sobre-saude-intima',
    title: 'Mitos e verdades sobre saúde íntima feminina: o que a ciência diz',
    category: 'Saúde Íntima',
    categorySlug: 'saude-intima',
    readTime: '5 min de leitura',
    image: 'assets/images/article-intima.jpg',
    summary: 'Duchas vaginais, sabonetes perfumados e desodorantes íntimos: saiba o que realmente protege e o que prejudica a microbiota vaginal protetora.',
    content: `
      <p class="lead">Cercada de tabus e desinformação comercial, a região íntima feminina possui mecanismos biológicos sofisticados de proteção que precisam ser compreendidos e respeitados.</p>

      <h3>Mito 1: A vagina precisa de lavagens internas e duchas higiênicas</h3>
      <p><strong>MITO!</strong> A vagina (canal interno) é autolimpante e abriga uma rica comunidade de microrganismos benéficos, predominantemente lactobacilos, que mantêm o pH ácido (entre 3,8 e 4,5), impedindo a proliferação de fungos como a <em>Candida albicans</em> e bactérias anaeróbias. Duchas internas removem essa barreira e aumentam expressivamente o risco de infecções.</p>

      <h3>Mito 2: Todo corrimento é sinal de doença</h3>
      <p><strong>MITO!</strong> A secreção fisiológica é completamente normal e saudável. Ela costuma ser esbranquiçada ou transparente, fluida ou viscosa de acordo com o momento do ciclo, sem cheiro incômodo e sem causar coceira ou ardência.</p>

      <h3>Verdade 3: Roupas justas e calcinhas sintéticas favorecem candidíase</h3>
      <p><strong>VERDADE!</strong> Tecidos sintéticos e roupas muito apertadas elevam o calor e a umidade local, criando o ambiente perfeito para a multiplicação fúngica. Sempre que possível, prefira calcinhas de tecido 100% algodão e durma sem calcinha para favorecer a aeração.</p>

      <h3>Mito 4: Sabonetes perfumados deixam a vulva mais saudável</h3>
      <p><strong>MITO!</strong> Fragrâncias e corantes artificiais frequentemente geram dermatites de contato, irritação da mucosa e desequilíbrio na flora vulvovaginal.</p>
    `,
    references: [
      'Centers for Disease Control and Prevention (CDC). Bacterial Vaginosis and Candidiasis Guidelines. 2021.',
      'FEBRASGO. Protocolo de Diagnóstico e Tratamento das Vulvovaginites. São Paulo, 2020.',
      'Conselho Regional de Enfermagem. Orientações de Enfermagem no Cuidado com a Saúde Íntima. 2022.'
    ]
  },
  {
    id: 'papel-da-enfermagem-na-saude-da-mulher',
    title: 'Qual é o papel da Enfermagem na saúde da mulher?',
    category: 'Enfermagem e Cuidado',
    categorySlug: 'enfermagem',
    readTime: '6 min de leitura',
    image: 'assets/images/article-enfermagem.jpg',
    summary: 'Descubra a relevância da consulta de Enfermagem no SUS e no setor privado: escuta atenta, educação em saúde, prevenção qualificada e cuidado integral.',
    content: `
      <p class="lead">A Enfermagem é a espinha dorsal do cuidado humanizado na saúde feminina, atuando na linha de frente da prevenção, do diálogo empático e da promoção do bem-estar biopsicossocial.</p>

      <h3>A consulta de Enfermagem em Saúde da Mulher</h3>
      <p>Respaldada pela Lei do Exercício Profissional da Enfermagem (Lei nº 7.498/86) e resoluções do COFEN, a consulta de Enfermagem é uma atividade privativa e resolutiva. Nela, o enfermeiro realiza:</p>
      <ul>
        <li>Anamnese clínica detalhada e exame físico geral e ginecológico;</li>
        <li>Coleta de material para exame citopatológico oncótico do colo uterino;</li>
        <li>Avaliação clínica das mamas e orientações de autopercepção corporal;</li>
        <li>Prescrição de medicamentos de acordo com protocolos assistenciais aprovados na instituição de saúde;</li>
        <li>Aconselhamento reprodutivo, planejamento familiar e inserção/acompanhamento de métodos contraceptivos;</li>
        <li>Rastreamento, aconselhamento e testes rápidos para Infecções Sexualmente Transmissíveis (ISTs).</li>
      </ul>

      <h3>Educação em saúde como ferramenta de transformação</h3>
      <p>Projetos acadêmicos como o <strong>Vivaenf Ginecologia</strong> nascem justamente com a missão de aproximar a ciência das mulheres através de linguagem simples, livre de estigmas e acolhedora, democratizando o conhecimento que salva vidas.</p>
    `,
    references: [
      'Brasil. Lei nº 7.498, de 25 de junho de 1986. Dispõe sobre a regulamentação do exercício da Enfermagem.',
      'Conselho Federal de Enfermagem (COFEN). Resolução COFEN nº 704/2022.',
      'Ministério da Saúde. Política Nacional de Atenção Integral à Saúde da Mulher (PNAISM). Brasília: Ministério da Saúde, 2004.'
    ]
  },
  {
    id: 'como-conversar-sobre-saude-feminina-sem-tabus',
    title: 'Como conversar sobre saúde feminina sem tabus?',
    category: 'Autocuidado e Diálogo',
    categorySlug: 'autocuidado',
    readTime: '5 min de leitura',
    image: 'assets/images/article-dialogo.jpg',
    summary: 'Superar o medo e a vergonha de falar sobre menstruação, sexualidade e corpo é o primeiro passo para uma relação saudável com a própria vida.',
    content: `
      <p class="lead">Historicamente, o corpo feminino e seus processos naturais foram tratados como motivo de silêncio e constrangimento. Romper essas barreiras é um imperativo de saúde pública.</p>

      <h3>A desmistificação da anatomia e da fisiologia</h3>
      <p>Muitas mulheres passam a vida sem conhecer a diferença entre vulva (parte externa: grandes e pequenos lábios, clitóris, meato uretral) e vagina (canal muscular interno). Chamar as partes do corpo pelo nome correto é libertador e facilita relatar sintomas com precisão aos profissionais de saúde.</p>

      <h3>Preparando-se para uma consulta acolhedora</h3>
      <p>Você tem o direito de ser ouvida com respeito, paciência e sem julgamentos morais. Antes da sua consulta:</p>
      <ul>
        <li>Anote suas dúvidas em um bloco de notas no celular para não esquecer nada durante o atendimento;</li>
        <li>Leve anotadas as datas das suas últimas menstruações e remédios em uso contínuo;</li>
        <li>Lembre-se: não há pergunta boba sobre seu corpo! Toda dúvida é legítima e merece atenção profissional.</li>
      </ul>

      <h3>Construindo redes de diálogo</h3>
      <p>Conversar abertamente com filhas, mães, amigas e educadoras sobre ciclos, métodos contraceptivos e cuidados básicos desfaz mitos e fortalece uma cultura de proteção mútua entre mulheres.</p>
    `,
    references: [
      'UNICEF & UNFPA. Pobreza Menstrual no Brasil: desigualdades e violações de direitos. 2021.',
      'FEBRASGO. Guia de Comunicação Eficaz Médico-Paciente em Ginecologia. 2020.',
      'Ministério da Saúde. Caderno de Atenção Básica: Saúde Sexual e Saúde Reprodutiva. 2013.'
    ]
  }
];

/* ==========================================================================
   2. Detalhes das Categorias de Saúde da Mulher
   ========================================================================== */
const HEALTH_CATEGORIES_DATA = {
  'saude-ginecologica': {
    title: 'Saúde Ginecológica',
    tag: 'Cuidado Contínuo',
    icon: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
    desc: 'Acompanhamento preventivo integral do trato genital feminino. Compreende a realização periódica de consultas clínicas, exames citopatológicos e rastreamento de disfunções ginecológicas.',
    bullets: [
      'Exame preventivo Papanicolau trienal após 2 resultados normais',
      'Avaliação da saúde vulvovaginal e pélvica',
      'Acolhimento de queixas de dores, corrimentos e sangramentos',
      'Escuta atenta e livre de julgamentos'
    ]
  },
  'ciclo-menstrual': {
    title: 'Ciclo Menstrual',
    tag: 'Autonomia Corporal',
    icon: '<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>',
    desc: 'O ciclo menstrual reflete o equilíbrio hormonal e geral do organismo. Identificar suas fases e padrões ajuda a prever sintomas e reconhecer alterações que necessitam de intervenção.',
    bullets: [
      'Compreensão das 4 fases hormonais: menstrual, folicular, ovulatória e lútea',
      'Diferença entre cólicas fisiológicas e patológicas (endometriose)',
      'Registro dos sintomas físicos e emocionais',
      'Impacto do estresse, nutrição e sono na ciclicidade'
    ]
  },
  'contracepcao': {
    title: 'Métodos Contraceptivos',
    tag: 'Planejamento Reprodutivo',
    icon: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>',
    desc: 'Orientação personalizada sobre métodos hormonais, não hormonais e de barreira disponíveis no SUS e no sistema privado, respeitando contraindicações e os desejos de cada mulher.',
    bullets: [
      'Métodos de barreira: preservativo externo e interno (dupla proteção)',
      'Dispositivo Intrauterino (DIU de Cobre, Prata e Hormonal)',
      'Contraceptivos orais combinados e de progestagênio isolado',
      'Injetáveis mensais e trimestrais, implantes subdérmicos'
    ]
  },
  'saude-intima': {
    title: 'Saúde Íntima',
    tag: 'Equilíbrio da Flora',
    icon: '<path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>',
    desc: 'A microbiota vaginal é um ecossistema delicado regido por bactérias protetoras. O cuidado correto previne queixas frequentes como candidíase e vaginose bacteriana.',
    bullets: [
      'Higiene exclusivamente externa da vulva com sabonete neutro',
      'Proibição de duchas vaginais internas e desodorantes íntimos',
      'Opção por tecidos de algodão e aeração noturna',
      'Identificação precoce de odores e secreções incomuns'
    ]
  },
  'climaterio-menopausa': {
    title: 'Climatério e Menopausa',
    tag: 'Maturidade com Qualidade',
    icon: '<path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm-1 4h2v2.95h-2v-2.95zm-7.45-.96l1.41 1.41 1.8-1.79-1.41-1.41-1.8 1.79z"/>',
    desc: 'O climatério é a transição fisiológica entre a fase reprodutiva e a não reprodutiva. Acolhemos transformações hormonais com ênfase na saúde cardiovascular, óssea e bem-estar emocional.',
    bullets: [
      'Manejo de ondas de calor (fogachos) e alterações do sono',
      'Atenção à densidade óssea e prevenção da osteoporose',
      'Saúde sexual e ressecamento vaginal',
      'Discussão fundamentada sobre terapias hormonais e não hormonais'
    ]
  },
  'prevencao-exames': {
    title: 'Prevenção e Exames de Rotina',
    tag: 'Rastreamento Confiável',
    icon: '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>',
    desc: 'A medicina e a enfermagem preventiva orientam a realização de exames baseados em evidências científicas sólidas, evitando tanto a omissão quanto o sobrediagnóstico desnecessário.',
    bullets: [
      'Citopatológico (Papanicolau): dos 25 aos 64 anos',
      'Mamografia de rastreamento: recomendada a cada 2 anos dos 50 aos 69 anos',
      'Testes rápidos de triagem para HIV, Sífilis e Hepatites B e C',
      'Autopercepção e atenção a sinais mamários suspeitos'
    ]
  },
  'autocuidado-bem-estar': {
    title: 'Autocuidado e Bem-Estar',
    tag: 'Cuidado Humanizado',
    icon: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
    desc: 'A saúde da mulher não se resume a órgãos reprodutivos: abrange nutrição, saúde mental, rede de apoio, dignidade menstrual e redução de sobrecargas diárias.',
    bullets: [
      'Combate à pobreza menstrual e garantia do acesso a itens básicos',
      'Atenção aos níveis de ansiedade e sobrecarga mental',
      'Prática regular de exercícios físicos e fortalecimento do assoalho pélvico',
      'Valorização do autocuidado sem cobranças inalcançáveis'
    ]
  }
};

/* ==========================================================================
   3. Inicialização da Navegação
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.header');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id], div[id].section');

  // Sticky header class on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.classList.toggle('open');
      mobileDrawer.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Active link scroll spy
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('active');
          } else if (href.startsWith('#')) {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/* ==========================================================================
   4. Sistema de Artigos Educativos (Grid, Filtro e Modal)
   ========================================================================== */
function initArticlesSystem() {
  const grid = document.getElementById('articlesGrid');
  const searchInput = document.getElementById('articleSearch');
  const categoryChips = document.querySelectorAll('.chip-btn');
  const modalBackdrop = document.getElementById('articleModalBackdrop');
  const modalClose = document.getElementById('articleModalClose');

  if (!grid) return;

  let currentCategory = 'all';
  let searchQuery = '';

  // Render cards
  function renderArticles() {
    const filtered = ARTICLES_DATA.filter(article => {
      const matchesCategory = currentCategory === 'all' || article.categorySlug === currentCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        article.title.toLowerCase().includes(q) || 
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <h4>Nenhum artigo encontrado</h4>
          <p>Tente buscar por outros termos como "papanicolau", "ciclo", "flora" ou "higiene".</p>
          <button class="btn btn-sm btn-outline" onclick="resetArticleSearch()" style="margin-top:16px;">Limpar busca</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(art => `
      <article class="article-card" data-article-id="${art.id}" onclick="openArticleModal('${art.id}')" tabindex="0" role="button" aria-label="Ler artigo: ${art.title}">
        <div class="article-thumb">
          <img src="${art.image}" alt="${art.title}">
          <span class="article-cat-badge">${art.category}</span>
        </div>
        <div class="article-body">
          <div class="article-meta">
            <span>📚 ${art.readTime}</span>
            <span>•</span>
            <span>Vivaenf Saúde</span>
          </div>
          <h3>${art.title}</h3>
          <p>${art.summary}</p>
          <div class="article-footer">
            <span class="link-arrow">
              Ler conteúdo
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
            </span>
          </div>
        </div>
      </article>
    `).join('');
  }

  // Filter category chips
  categoryChips.forEach(chip => {
    chip.addEventListener('click', () => {
      categoryChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentCategory = chip.getAttribute('data-category');
      renderArticles();
    });
  });

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderArticles();
    });
  }

  // Expose reset to global scope
  window.resetArticleSearch = () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    currentCategory = 'all';
    categoryChips.forEach(c => c.classList.toggle('active', c.getAttribute('data-category') === 'all'));
    renderArticles();
  };

  // Initial render
  renderArticles();

  // Close modal events
  if (modalClose && modalBackdrop) {
    modalClose.addEventListener('click', closeArticleModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeArticleModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
        closeArticleModal();
      }
    });
  }

  // Check URL hash for direct article opening
  if (window.location.hash && window.location.hash.startsWith('#artigo-')) {
    const articleId = window.location.hash.replace('#artigo-', '');
    setTimeout(() => openArticleModal(articleId), 400);
  }
}

// Open and Close Modal Functions
window.openArticleModal = (articleId) => {
  const article = ARTICLES_DATA.find(a => a.id === articleId);
  if (!article) return;

  const modalBackdrop = document.getElementById('articleModalBackdrop');
  const modalImg = document.getElementById('modalArticleImg');
  const modalBadge = document.getElementById('modalArticleBadge');
  const modalMeta = document.getElementById('modalArticleMeta');
  const modalTitle = document.getElementById('modalArticleTitle');
  const modalContent = document.getElementById('modalArticleContent');
  const modalReferences = document.getElementById('modalArticleReferences');

  if (modalImg) modalImg.src = article.image;
  if (modalBadge) modalBadge.textContent = article.category;
  if (modalMeta) modalMeta.textContent = `📚 ${article.readTime} • Produzido pela Equipe Vivaenf Ginecologia`;
  if (modalTitle) modalTitle.textContent = article.title;
  if (modalContent) modalContent.innerHTML = article.content;

  if (modalReferences) {
    modalReferences.innerHTML = `
      <h4>Fontes e Referências Técnico-Científicas</h4>
      <ul>
        ${article.references.map(ref => `<li>• ${ref}</li>`).join('')}
      </ul>
    `;
  }

  modalBackdrop?.classList.add('active');
  document.body.style.overflow = 'hidden';
  history.replaceState(null, '', `#artigo-${articleId}`);
};

window.closeArticleModal = () => {
  const modalBackdrop = document.getElementById('articleModalBackdrop');
  modalBackdrop?.classList.remove('active');
  document.body.style.overflow = '';
  // Restore section hash or clean
  if (window.location.hash.startsWith('#artigo-')) {
    history.replaceState(null, '', '#conteudos');
  }
};

window.shareArticle = () => {
  if (navigator.share) {
    navigator.share({
      title: document.getElementById('modalArticleTitle')?.textContent || 'Vivaenf Ginecologia',
      text: 'Confira este artigo educativo sobre saúde da mulher do projeto Vivaenf Ginecologia:',
      url: window.location.href
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToast('Link do artigo copiado para a área de transferência!');
    }).catch(() => {
      showToast('Selecione e copie o link na barra de endereços.');
    });
  }
};

/* ==========================================================================
   5. Sistema de Categorias de Saúde da Mulher (Modais / Visualizadores)
   ========================================================================== */
function initHealthCategoriesSystem() {
  window.openCategoryModal = (catKey) => {
    const data = HEALTH_CATEGORIES_DATA[catKey];
    if (!data) return;

    const modalBackdrop = document.getElementById('articleModalBackdrop');
    const modalImg = document.getElementById('modalArticleImg');
    const modalBadge = document.getElementById('modalArticleBadge');
    const modalMeta = document.getElementById('modalArticleMeta');
    const modalTitle = document.getElementById('modalArticleTitle');
    const modalContent = document.getElementById('modalArticleContent');
    const modalReferences = document.getElementById('modalArticleReferences');

    if (modalImg) modalImg.src = 'assets/images/wellness-photo.jpg';
    if (modalBadge) modalBadge.textContent = data.tag;
    if (modalMeta) modalMeta.textContent = `Guia Temático • Saúde da Mulher Vivaenf`;
    if (modalTitle) modalTitle.textContent = data.title;
    
    if (modalContent) {
      modalContent.innerHTML = `
        <p class="lead">${data.desc}</p>
        <h3>Orientações e Pontos de Cuidado</h3>
        <ul>
          ${data.bullets.map(b => `<li><strong>•</strong> ${b}</li>`).join('')}
        </ul>
        <div class="warning-callout">
          <strong>Acolhimento e Diálogo</strong>
          O projeto Vivaenf reforça que cada organismo é singular. Questões relacionadas a dores, corrimentos ou escolha de métodos devem ser discutidas com sua equipe de enfermagem ou ginecologia de confiança.
        </div>
      `;
    }

    if (modalReferences) {
      modalReferences.innerHTML = `
        <h4>Fontes Oficiais</h4>
        <ul>
          <li>• Ministério da Saúde do Brasil — Cadernos de Atenção Básica em Saúde da Mulher</li>
          <li>• Federação Brasileira das Associações de Ginecologia e Obstetrícia (FEBRASGO)</li>
          <li>• Organização Mundial da Saúde (OMS) — Diretrizes de Saúde Sexual e Reprodutiva</li>
        </ul>
      `;
    }

    modalBackdrop?.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
}

/* ==========================================================================
   6. Accordion Interativo da Seção de Cuidados e Prevenção
   ========================================================================== */
function initAccordion() {
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all other items for a clean accordion effect
      accordionItems.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.accordion-header')?.setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked item
      if (!isOpen) {
        item.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   7. Validação e Envio do Formulário de Contato
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const successBanner = document.getElementById('contactSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    let isValid = true;

    // Fields
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');

    // Name validation
    if (!nameInput.value.trim() || nameInput.value.trim().length < 3) {
      showFieldError(nameInput, 'Por favor, informe seu nome completo.');
      isValid = false;
    } else {
      clearFieldError(nameInput);
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      showFieldError(emailInput, 'Por favor, insira um e-mail válido.');
      isValid = false;
    } else {
      clearFieldError(emailInput);
    }

    // Message validation
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      showFieldError(messageInput, 'Sua mensagem deve conter pelo menos 10 caracteres.');
      isValid = false;
    } else {
      clearFieldError(messageInput);
    }

    if (!isValid) {
      e.preventDefault();
      return;
    }

    // Registra data e horário oficial do Brasil (Brasília)
    const horarioInput = document.getElementById('contactHorarioEnvio');
    if (horarioInput) {
      horarioInput.value = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) + ' (Horário de Brasília)';
    }

    // Se estiver aberto como arquivo local (file://), navegadores bloqueiam requisições assíncronas (fetch).
    // Permitimos o envio nativo do formulário HTML, que funciona 100% de qualquer máquina sem bloqueio!
    if (window.location.protocol === 'file:') {
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.innerHTML = `<span>Enviando para Formspree...</span>`;
      }
      // Não chama e.preventDefault(), permitindo o envio nativo do HTML para o Formspree
      return true;
    }

    // Quando estiver hospedado em servidor (HTTP/HTTPS na Vercel ou localhost), faz o envio em segundo plano
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Enviando mensagem...</span>`;

    const formData = new FormData(form);

    fetch(form.action || 'https://formspree.io/f/mnpjlpyo', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(async (response) => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      if (response.ok) {
        form.reset();

        if (successBanner) {
          successBanner.classList.add('visible');
          setTimeout(() => successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
        }

        showToast('Mensagem enviada com sucesso para a equipe Vivaenf!');
      } else {
        const data = await response.json().catch(() => ({}));
        let errorMsg = 'Não foi possível enviar sua mensagem no momento.';
        if (data && data.errors && data.errors.length > 0) {
          errorMsg = data.errors.map(err => err.message).join(', ');
        }
        showToast(errorMsg);
      }
    })
    .catch((error) => {
      console.error('Erro ao enviar formulário:', error);
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      showToast('Ocorreu uma falha de conexão. Tente novamente em instantes.');
    });
  });

  function showFieldError(input, message) {
    const group = input.closest('.form-group');
    if (!group) return;
    group.classList.add('has-error');
    input.classList.add('error');
    const errorEl = group.querySelector('.form-error-msg');
    if (errorEl) errorEl.textContent = message;
  }

  function clearFieldError(input) {
    const group = input.closest('.form-group');
    if (!group) return;
    group.classList.remove('has-error');
    input.classList.remove('error');
  }

  // Real-time error removal on input
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => clearFieldError(input));
  });
}

/* ==========================================================================
   8. Toast Notification System
   ========================================================================== */
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg class="toast-icon" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Animate in
  setTimeout(() => toast.classList.add('show'), 50);

  // Remove after 4s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* ==========================================================================
   9. Ano Dinâmico
   ========================================================================== */
function initYear() {
  const currentYear = new Date().getFullYear();
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = currentYear;
  });
}
