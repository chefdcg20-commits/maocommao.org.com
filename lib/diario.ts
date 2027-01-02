export type DiarioPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  publishedLabel: string;
  eventDate: string;
  eventDateLabel: string;
  image: string;
  imageAlt: string;
  imageOrientation?: 'portrait' | 'landscape' | 'wide' | 'fourThree';
  storyImage?: string;
  storyImageAlt?: string;
  storyImageCaption?: string;
  gallery?: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;
  seoTitle?: string;
  keywords?: string[];
  youtubeId?: string;
  youtubeUrl?: string;
  useCustomVideoCover?: boolean;
  videoPublishedAt?: string;
  paragraphs: string[];
};

export const diarioPosts: DiarioPost[] = [
  {
    slug: 'treino-adulto-das-20h-circuito-despedida-de-2026-jiu-jitsu',
    title: 'Treino adulto das 20h: circuito e despedida de 2026',
    seoTitle: 'Jiu-jítsu adulto em Diadema: circuito e despedida de 2026',
    excerpt:
      'A turma adulta das 20h fechou o ano com circuito, treino pesado e despedida de 2026 no Projeto Mão Com Mão. Assista!',
    keywords: [
      'jiu-jítsu adulto em Diadema',
      'treino de jiu-jítsu em Diadema',
      'circuito de treino de jiu-jítsu',
      'Projeto Mão Com Mão',
      'projeto social de jiu-jítsu'
    ],
    category: 'Vídeo',
    publishedAt: '2027-01-02',
    publishedLabel: '2 de janeiro de 2027',
    eventDate: '2026-12-17',
    eventDateLabel: 'Quinta-feira, 17 de dezembro de 2026',
    image: '/images/diario-adulto-20h-circuito-despedida-2026.jpg',
    imageAlt: 'Turma adulta do Projeto Mão Com Mão fazendo o circuito no tatame no último treino de 2026',
    imageOrientation: 'wide',
    youtubeId: '-xl-N6GZhDo',
    youtubeUrl: 'https://youtu.be/-xl-N6GZhDo',
    useCustomVideoCover: true,
    videoPublishedAt: '2027-01-01T07:00:36-03:00',
    paragraphs: [
      'A turma adulta das 20h do Projeto Social Mão Com Mão fechou 2026 no tatame, em Diadema, com circuito e treino pesado.',
      'No vídeo você acompanha o convite para o treino, o circuito e a despedida do ano. Se você quer treinar jiu-jítsu, a porta está aberta.',
      'Os treinos acontecem às quintas-feiras, nas turmas das 18h, 19h e 20h. Venha treinar com a gente. Oss!'
    ]
  },
  {
    slug: 'turma-das-19h-treino-rivalidade-recado-do-mestre-jiu-jitsu',
    title: 'Turma das 19h: treino, rivalidade e o recado do mestre',
    seoTitle: 'Treino de jiu-jítsu em Diadema: turma das 19h e o recado do mestre',
    excerpt:
      'O último treino do ano da turma das 19h: técnica, rivalidade na brincadeira e o recado do mestre sobre a evolução de todo mundo em 2026. Assista!',
    keywords: [
      'treino de jiu-jítsu em Diadema',
      'jiu-jítsu infantil em Diadema',
      'turma das 19h',
      'Projeto Mão Com Mão',
      'projeto social de jiu-jítsu'
    ],
    category: 'Vídeo',
    publishedAt: '2026-12-26',
    publishedLabel: '26 de dezembro de 2026',
    eventDate: '2026-12-17',
    eventDateLabel: 'Quinta-feira, 17 de dezembro de 2026',
    image: '/images/diario-turma-19h-treino-rivalidade.jpg',
    imageAlt: 'Treino da turma das 19h do Projeto Mão Com Mão: mestre observando e alunos treinando no tatame',
    imageOrientation: 'wide',
    youtubeId: 'IT7La4aRusI',
    youtubeUrl: 'https://youtu.be/IT7La4aRusI',
    useCustomVideoCover: true,
    videoPublishedAt: '2026-12-25T07:00:30-03:00',
    paragraphs: [
      'A turma das 19h do Projeto Social Mão Com Mão fechou o ano no tatame, em Diadema, com treino de técnica e aquela rivalidade saudável, na brincadeira.',
      'No vídeo você acompanha a chamada da turma, os treinos e o recado do mestre sobre a evolução de todo mundo em 2026.',
      'Os treinos acontecem às quintas-feiras, nas turmas das 18h, 19h e 20h. Venha treinar com a gente. Oss!'
    ]
  },
  {
    slug: 'graduacao-2026-faixa-nova-oracao-alegria-jiu-jitsu-diadema',
    title: 'Graduação 2026: faixa nova, oração e muita alegria',
    seoTitle: 'Graduação de jiu-jítsu 2026 em Diadema: faixa nova e muita alegria',
    excerpt:
      'Foi dia de festa no Projeto Mão Com Mão. Assista à Graduação 2026: a chegada, a entrega das faixas e dos graus, a palavra, a oração e a faixa pro alto.',
    keywords: [
      'graduação de jiu-jítsu 2026',
      'graduação de jiu-jítsu em Diadema',
      'graduação Mão Com Mão',
      'Projeto Mão Com Mão',
      'jiu-jítsu infantil em Diadema'
    ],
    category: 'Vídeo',
    publishedAt: '2026-12-13',
    publishedLabel: '13 de dezembro de 2026',
    eventDate: '2026-12-13',
    eventDateLabel: 'Domingo, 13 de dezembro de 2026, no Ginásio Rômulo Ducan Arante',
    image: '/images/diario-graduacao-2026-faixa-nova.jpg',
    imageAlt: 'Graduação 2026: alunos e professores do Projeto Mão Com Mão jogando as faixas para o alto no ginásio',
    imageOrientation: 'wide',
    youtubeId: 'sVs6Rv-cpUA',
    youtubeUrl: 'https://youtu.be/sVs6Rv-cpUA',
    useCustomVideoCover: true,
    videoPublishedAt: '2026-12-13T15:33:29-03:00',
    paragraphs: [
      'Foi dia de festa no Projeto Social Mão Com Mão. No domingo, 13 de dezembro, o Ginásio Rômulo Ducan Arante recebeu alunos, professores e famílias para a Graduação 2026.',
      'No vídeo você acompanha a chegada, a entrega das faixas e dos graus, a palavra, a oração e o momento da faixa pro alto.',
      'Parabéns a todos os graduados e às famílias que caminham com a gente. Cada faixa nova representa presença, disciplina, respeito e perseverança.',
      'Assista, curta e compartilhe. O seu apoio faz o projeto crescer. Oss!'
    ]
  },
  {
    slug: 'mae-e-filho-no-tatame-treino-18h-19h-20h-jiu-jitsu',
    title: 'Mãe e filho no tatame: o jiu-jítsu que une gerações',
    seoTitle: 'Mãe e filho no tatame: jiu-jítsu em família em Diadema',
    excerpt:
      'O novo vídeo do canal mostra os treinos das 18h, 19h e 20h, com crianças e adultos crescendo juntos, e um momento especial de mãe e filho no tatame.',
    keywords: [
      'jiu-jítsu em família',
      'mãe e filho no jiu-jítsu',
      'jiu-jítsu em Diadema',
      'Projeto Mão Com Mão',
      'projeto social de jiu-jítsu'
    ],
    category: 'Vídeo',
    publishedAt: '2026-12-12',
    publishedLabel: '12 de dezembro de 2026',
    eventDate: '2026-12-12',
    eventDateLabel: 'Sábado, 12 de dezembro de 2026',
    image: '/images/diario-mae-e-filho-no-tatame.jpg',
    imageAlt: 'Capa do vídeo Mãe e Filho no Tatame, com os treinos das 18h, 19h e 20h do Projeto Mão Com Mão',
    imageOrientation: 'wide',
    youtubeId: 'Cy9uoEJzf9g',
    youtubeUrl: 'https://youtu.be/Cy9uoEJzf9g',
    useCustomVideoCover: true,
    videoPublishedAt: '2026-12-12T08:48:12-03:00',
    paragraphs: [
      'No Projeto Mão Com Mão, o jiu-jítsu une gerações. O novo vídeo do canal acompanha um pouco dos treinos das turmas das 18h, 19h e 20h, com crianças e adultos aprendendo, treinando e crescendo juntos no tatame.',
      'Entre os destaques está um momento especial de mãe e filho compartilhando o mesmo caminho. É uma imagem que resume bem o que buscamos: o esporte aproximando as famílias.',
      'Cada aula fortalece o corpo, ensina disciplina e respeito e constrói vínculos dentro e fora do tatame. É assim que o projeto promove transformação por meio do esporte em Diadema.',
      'Assista, deixe seu gostei, inscreva-se no canal e compartilhe com quem também acredita na força do esporte e da família. Oss!'
    ]
  },
  {
    slug: 'graduacao-jiu-jitsu-13-dezembro-mao-com-mao',
    title: 'Graduação 2026 do Projeto Mão Com Mão',
    seoTitle: 'Graduação 2026 de jiu-jítsu em Diadema',
    excerpt:
      'Neste domingo, 13 de dezembro, às 10h, nossos alunos vivem um dia especial: a Graduação 2026 do Projeto Mão Com Mão, no Ginásio Rômulo Ducan Arante. As famílias são nossas convidadas.',
    keywords: [
      'graduação de jiu-jítsu em Diadema',
      'graduação Mão Com Mão',
      'troca de faixa jiu-jítsu infantil',
      'Projeto Mão Com Mão',
      'jiu-jítsu em Diadema'
    ],
    category: 'Evento',
    publishedAt: '2026-12-12',
    publishedLabel: '12 de dezembro de 2026',
    eventDate: '2026-12-13',
    eventDateLabel: 'Domingo, 13 de dezembro de 2026, às 10h, no Ginásio Rômulo Ducan Arante',
    image: '/images/diario-turma-crescendo-novo-espaco.jpg',
    imageAlt: 'Alunos, professores e famílias do Projeto Mão Com Mão reunidos no tatame',
    imageOrientation: 'fourThree',
    paragraphs: [
      'Chegou a hora. Neste domingo, 13 de dezembro, às 10h, o Projeto Mão Com Mão realiza a Graduação 2026 dos seus alunos, no Ginásio Rômulo Ducan Arante, na Av. Casa Grande, 485, em Diadema.',
      'A graduação reconhece o esforço, a frequência, a disciplina e o crescimento de cada um ao longo da caminhada no tatame. Mais do que trocar de faixa, é a celebração do compromisso, do respeito e da perseverança.',
      'As famílias são parte dessa conquista e são nossas convidadas. Cheguem com antecedência, tragam o carinho e a torcida.',
      'Parabéns a todos os alunos, professores e responsáveis que construíram esse momento juntos. Nos vemos no ginásio. Oss!'
    ]
  },
  {
    slug: 'rumo-graduacao-treino-18h-19h-jiu-jitsu-diadema',
    title: 'Rumo à graduação: turmas das 18h e 19h intensificam os treinos',
    seoTitle: 'Rumo à graduação: treino de jiu-jítsu infantil em Diadema',
    excerpt:
      'O novo vídeo acompanha o treino das turmas das 18h e 19h e traz o convite para a graduação do Projeto Mão Com Mão, marcada para 13 de dezembro, às 10h.',
    keywords: [
      'graduação de jiu-jítsu em Diadema',
      'jiu-jítsu infantil em Diadema',
      'Projeto Mão Com Mão',
      'treino de jiu-jítsu para crianças',
      'graduação Mão Com Mão 13 de dezembro'
    ],
    category: 'Vídeo',
    publishedAt: '2026-11-27',
    publishedLabel: '27 de novembro de 2026',
    eventDate: '2026-11-26',
    eventDateLabel: 'Quinta-feira, 26 de novembro de 2026',
    image: '/images/diario-rumo-graduacao-treino-18h-19h.jpg',
    imageAlt: 'Capa do vídeo Rumo à Graduação, com alunos do Projeto Mão Com Mão treinando jiu-jítsu em Diadema',
    imageOrientation: 'wide',
    youtubeId: '9ronLrzGDjU',
    youtubeUrl: 'https://youtu.be/9ronLrzGDjU',
    videoPublishedAt: '2026-11-27T15:21:33-03:00',
    paragraphs: [
      'O Projeto Mão Com Mão já está em clima de graduação. O vídeo mais recente do canal registra o treino de quinta-feira das turmas infantis das 18h e 19h, em uma noite de aprendizado, alegria e preparação no tatame.',
      'Durante a aula, os alunos receberam orientações importantes sobre estabilizar a posição, passar a guarda e manter a segurança durante os exercícios. Cada detalhe faz parte da evolução técnica e da formação de atletas mais conscientes e disciplinados.',
      'A graduação será realizada no dia 13 de dezembro, às 10h. Será um momento especial para reconhecer o esforço, a frequência e o crescimento dos alunos, além de celebrar o trabalho construído junto às famílias e à comunidade.',
      'Mais do que trocar de faixa, a graduação representa compromisso, respeito e perseverança. A preparação já começou, e cada treino aproxima nossos alunos dessa nova etapa dentro do jiu-jítsu.',
      'Assista ao vídeo, inscreva-se no canal e compartilhe o convite. Contamos com a presença das famílias na graduação do Projeto Mão Com Mão. Oss!'
    ]
  },
  {
    slug: 'futuros-faixas-pretas-dia-de-treino-jiu-jitsu-social',
    title: 'Futuros faixas-pretas: um dia de treino no Projeto Mão Com Mão',
    seoTitle: 'Jiu-jítsu social em Diadema: futuros faixas-pretas em treino',
    excerpt:
      'O novo vídeo acompanha as turmas infantis das 18h e 19h e o treino adulto das 20h, com uma aula sobre os três pontos fundamentais para executar uma raspagem.',
    keywords: [
      'jiu-jítsu social em Diadema',
      'jiu-jítsu infantil em Diadema',
      'aula de raspagem no jiu-jítsu',
      'Projeto Mão Com Mão',
      'treino de jiu-jítsu para crianças e adultos'
    ],
    category: 'Vídeo',
    publishedAt: '2026-11-20',
    publishedLabel: '20 de novembro de 2026',
    eventDate: '2026-11-20',
    eventDateLabel: 'Sexta-feira, 20 de novembro de 2026',
    image: '/images/diario-futuros-faixa-preta-treino-mao-com-mao.jpg',
    imageAlt: 'Capa do vídeo Futuros Faixa Preta com alunos e professores do Projeto Mão Com Mão reunidos no tatame',
    imageOrientation: 'wide',
    youtubeId: 'aFMA2NMfqdE',
    youtubeUrl: 'https://youtu.be/aFMA2NMfqdE',
    videoPublishedAt: '2026-11-20T11:50:13-03:00',
    paragraphs: [
      'O vídeo mais recente do canal Mão Com Mão acompanha um dia completo de atividades no projeto social de jiu-jítsu em Diadema, reunindo crianças, jovens e adultos no mesmo propósito de evolução.',
      'A programação começa com a turma infantil das 18h e continua com os alunos das 19h. Às 20h, o treino adulto encerra a sequência, mostrando como o projeto atende diferentes idades e fortalece os vínculos entre atletas e famílias.',
      'Durante a aula, os alunos aprendem os três pontos fundamentais para executar uma raspagem. A técnica ensina a sair de uma posição inferior, desequilibrar o adversário e conquistar uma posição mais favorável com controle e segurança.',
      'Cada treino representa o começo de uma caminhada. Os futuros faixas-pretas são formados com constância, respeito, disciplina e apoio coletivo — valores que o Projeto Mão Com Mão trabalha dentro e fora do tatame.',
      'Assista ao vídeo, inscreva-se no canal e compartilhe. Cada visualização ajuda o projeto a alcançar novas famílias e fortalecer o jiu-jítsu social em Diadema. Oss!'
    ]
  },
  {
    slug: 'aniversario-no-tatame-jiu-jitsu-social',
    title: 'Aniversário no tatame: treino, união e celebração no Mão Com Mão',
    seoTitle: 'Aniversário no Tatame: jiu-jítsu social em Diadema',
    excerpt:
      'O novo vídeo do Projeto Mão Com Mão reúne treino de jiu-jítsu, cabo de guerra, oração e uma celebração especial para os aniversariantes da nossa comunidade.',
    keywords: [
      'aniversário no tatame',
      'jiu-jítsu social em Diadema',
      'jiu-jítsu infantil em Diadema',
      'Projeto Mão Com Mão',
      'treino de jiu-jítsu para crianças'
    ],
    category: 'Vídeo',
    publishedAt: '2026-11-13',
    publishedLabel: '13 de novembro de 2026',
    eventDate: '2026-11-13',
    eventDateLabel: 'Sexta-feira, 13 de novembro de 2026',
    image: '/images/diario-aniversario-no-tatame.jpg',
    imageAlt: 'Capa do vídeo Aniversário no Tatame do Projeto Mão Com Mão, com alunos e professores de jiu-jítsu',
    imageOrientation: 'wide',
    youtubeId: 'sc6o8UuEv8U',
    youtubeUrl: 'https://youtu.be/sc6o8UuEv8U',
    videoPublishedAt: '2026-11-13T11:36:14-03:00',
    paragraphs: [
      'O novo vídeo do canal Mão Com Mão mostra um dia especial no projeto: treino de jiu-jítsu, brincadeiras, união e uma comemoração no tatame para os aniversariantes da nossa comunidade.',
      'Além das atividades técnicas, a turma participou de um animado cabo de guerra. A dinâmica fortalece o espírito de equipe, a cooperação e a amizade entre crianças, jovens e professores.',
      'O encontro também teve um momento de oração e agradecimento pela vida dos aniversariantes. Celebrar juntos reforça os vínculos que tornam o Projeto Mão Com Mão uma grande família dentro e fora do tatame.',
      'No jiu-jítsu social, cada aula é uma oportunidade de ensinar disciplina, respeito, solidariedade e convivência. O esporte aproxima as famílias e ajuda a construir experiências positivas para toda a comunidade de Diadema.',
      'Assista a “Aniversário no Tatame”, inscreva-se no canal e compartilhe. Cada visualização ajuda o Projeto Mão Com Mão a alcançar novas famílias e fortalecer o esporte social. Oss!'
    ]
  },
  {
    slug: 'turma-expandindo-projeto-pede-espaco-maior',
    title: 'A turma está expandindo: projeto continua pedindo um espaço maior',
    seoTitle: 'Projeto de jiu-jítsu cresce e pede espaço maior em Diadema',
    excerpt:
      'O crescimento das turmas levou o Projeto Mão Com Mão a ampliar a carga horária e dividir os alunos em três grupos para atender as famílias com segurança e qualidade.',
    keywords: [
      'projeto de jiu-jítsu em Diadema',
      'jiu-jítsu infantil em Diadema',
      'esporte social para crianças',
      'Projeto Mão Com Mão',
      'espaço para projeto social'
    ],
    category: 'Comunidade',
    publishedAt: '2026-10-15',
    publishedLabel: '15 de outubro de 2026',
    eventDate: '2026-10-15',
    eventDateLabel: 'Quinta-feira, 15 de outubro de 2026',
    image: '/images/diario-turma-expandindo-jovens.jpg',
    imageAlt: 'Turma de jovens e professores do Projeto Mão Com Mão reunidos no tatame em Diadema',
    imageOrientation: 'fourThree',
    gallery: [
      {
        src: '/images/diario-turma-expandindo-infantil-1.jpg',
        alt: 'Primeira turma infantil do Projeto Mão Com Mão reunida depois do treino de jiu-jítsu',
        caption: 'Uma das turmas infantis organizadas para receber melhor os alunos no espaço disponível.'
      },
      {
        src: '/images/diario-turma-expandindo-infantil-2.jpg',
        alt: 'Segunda turma infantil com alunos, familiares e professores do Projeto Mão Com Mão',
        caption: 'O crescimento do projeto reflete a participação das famílias e a força do jiu-jítsu na comunidade.'
      }
    ],
    paragraphs: [
      'A turma cresceu tanto que o Projeto Mão Com Mão precisou aumentar a carga horária dos treinos e dividir os alunos em três grupos para acomodar todos no espaço disponível.',
      'A nova organização permite oferecer aulas com mais segurança, atenção e qualidade. Ao mesmo tempo, mostra que o espaço atual está ficando pequeno diante do interesse de crianças, jovens e famílias da região.',
      'Esse crescimento representa a evolução do jiu-jítsu em nossa comunidade e a integração das famílias ao projeto de artes marciais. O tatame se tornou um ponto de encontro para disciplina, respeito, convivência e oportunidades.',
      'O Projeto Mão Com Mão continua pedindo um espaço maior, adequado ao número de alunos e às atividades desenvolvidas. Com apoio público, privado e comunitário, será possível ampliar o atendimento e alcançar ainda mais pessoas.',
      'Vale a pena acreditar no esporte e em sua capacidade de transformar vidas. — Daniel Guedes, secretário e professor do Projeto Mão Com Mão. Oss!'
    ]
  },
  {
    slug: 'jiu-jitsu-kids-desafio-derrubar-luisao',
    title: 'Jiu-jítsu Kids unem forças para tentar derrubar o Luisão',
    seoTitle: 'Jiu-jítsu infantil em Diadema: desafio contra o Luisão',
    excerpt:
      'No novo vídeo do Projeto Mão Com Mão, a turma infantil entra em ação e trabalha em equipe em um desafio divertido para tentar derrubar o Luisão.',
    keywords: [
      'jiu-jítsu infantil em Diadema',
      'jiu-jítsu kids',
      'treino de jiu-jítsu para crianças',
      'Projeto Mão Com Mão',
      'esporte social em Diadema'
    ],
    category: 'Vídeo',
    publishedAt: '2026-10-15',
    publishedLabel: '15 de outubro de 2026',
    eventDate: '2026-10-15',
    eventDateLabel: 'Quinta-feira, 15 de outubro de 2026',
    image: '/images/diario-video-jiu-jitsu-kids-luisao.png',
    imageAlt: 'Capa do vídeo em que crianças do Projeto Mão Com Mão tentam derrubar o professor Luisão durante o treino de jiu-jítsu',
    imageOrientation: 'wide',
    youtubeId: 'dnFIAJvLRu0',
    youtubeUrl: 'https://youtu.be/dnFIAJvLRu0',
    useCustomVideoCover: true,
    videoPublishedAt: '2026-10-15T23:18:00-03:00',
    paragraphs: [
      'O novo vídeo do canal Mão Com Mão mostra um momento especial do treino infantil: os alunos se unem em um desafio coletivo para tentar derrubar o Luisão no tatame.',
      'A brincadeira exige mais do que força. As crianças precisam coordenar movimentos, manter o equilíbrio, ouvir as orientações e trabalhar juntas para alcançar o objetivo.',
      'Atividades lúdicas como essa tornam o aprendizado mais envolvente e ajudam a desenvolver confiança, disciplina, respeito, cooperação e amizade entre os alunos.',
      'O desafio também mostra a alegria presente nas aulas gratuitas de jiu-jítsu do Projeto Mão Com Mão em Diadema, onde o esporte é usado como ferramenta de educação e transformação social.',
      'Será que o Jiu-jítsu Kids conseguiu derrubar o Luisão? Assista ao vídeo até o final, inscreva-se no canal e compartilhe. Cada visualização ajuda o projeto a alcançar novas famílias. Oss!'
    ]
  },
  {
    slug: 'treino-insano-criancas-contra-sensei-jok',
    title: 'Crianças unem forças em treino divertido contra o Sensei Jok',
    seoTitle: 'Jiu-jítsu infantil em Diadema: desafio contra o Sensei Jok',
    excerpt:
      'Em um treino cheio de energia, as crianças do Projeto Mão Com Mão unem técnica, força e trabalho em equipe para tentar derrubar o Sensei Jok.',
    keywords: [
      'jiu-jítsu infantil em Diadema',
      'treino de jiu-jítsu para crianças',
      'Sensei Jok',
      'Projeto Mão Com Mão',
      'esporte social em Diadema'
    ],
    category: 'Vídeo',
    publishedAt: '2026-10-09',
    publishedLabel: '9 de outubro de 2026',
    eventDate: '2026-10-08',
    eventDateLabel: 'Quinta-feira, 8 de outubro de 2026',
    image: '/images/diario-video-treino-insano-sensei-jok.jpg',
    imageAlt: 'Capa do vídeo em que crianças do Projeto Mão Com Mão desafiam o Sensei Jok em um treino de jiu-jítsu',
    imageOrientation: 'wide',
    youtubeId: 'jq6RIIUnyqI',
    youtubeUrl: 'https://youtu.be/jq6RIIUnyqI',
    videoPublishedAt: '2026-10-09T07:00:34-03:00',
    paragraphs: [
      'O novo vídeo do canal Mão Com Mão registra um treino que transformou o tatame em um desafio coletivo: a criançada uniu forças para tentar derrubar o Sensei Jok.',
      'A atividade combina técnica, força, equilíbrio e muita diversão. Mais do que buscar uma queda, os alunos precisam cooperar, respeitar as orientações e aplicar o que aprendem durante as aulas.',
      'Desafios lúdicos como esse mantêm as crianças motivadas e ajudam a desenvolver disciplina, confiança, amizade e espírito de equipe. É assim que o jiu-jítsu se torna uma ferramenta de formação dentro e fora do tatame.',
      'Será que a turma conseguiu derrubar o Sensei Jok? Assista ao vídeo até o final para descobrir e conhecer um pouco mais das aulas gratuitas de jiu-jítsu infantil do Projeto Mão Com Mão em Diadema.',
      'Inscreva-se no canal e compartilhe a matéria. Cada visualização ajuda o projeto a alcançar novas famílias e amplia a força do esporte social em nossa comunidade. Oss!'
    ]
  },
  {
    slug: 'testemunho-mae-alta-medica-jiu-jitsu',
    title: 'Mãe relata avanços da filha com o jiu-jítsu e alta médica',
    seoTitle: 'Testemunho: jiu-jítsu, disciplina e bem-estar | Mão Com Mão',
    excerpt:
      'Em depoimento ao Projeto Mão Com Mão, uma mãe conta que a filha apresentou avanços no bem-estar, recebeu alta médica e teve a medicação suspensa por orientação profissional.',
    keywords: [
      'testemunho jiu-jítsu infantil',
      'jiu-jítsu e bem-estar infantil',
      'TDAH e esporte',
      'ansiedade infantil e atividade física',
      'Projeto Mão Com Mão Diadema'
    ],
    category: 'Vídeo',
    publishedAt: '2026-10-05',
    publishedLabel: '5 de outubro de 2026',
    eventDate: '2026-10-02',
    eventDateLabel: 'Sexta-feira, 2 de outubro de 2026',
    image: '/images/diario-video-testemunho-mae-alta-medica.jpg',
    imageAlt: 'Capa do vídeo com o testemunho de uma mãe sobre os avanços da filha após começar no jiu-jítsu',
    imageOrientation: 'wide',
    youtubeId: '9jPNSiILhws',
    youtubeUrl: 'https://youtu.be/9jPNSiILhws',
    videoPublishedAt: '2026-10-02T07:00:27-03:00',
    paragraphs: [
      'No vídeo mais recente do canal Mão Com Mão, uma mãe compartilha um testemunho emocionante sobre mudanças que observou na filha depois que ela passou a participar das aulas de jiu-jítsu.',
      'Segundo o relato da mãe, a criança havia recebido diagnóstico de TDAH, enfrentava ansiedade e fazia uso de medicação. Ela conta que, depois de um período praticando o esporte e mantendo o acompanhamento de saúde, a filha recebeu alta médica e teve a medicação suspensa por orientação profissional.',
      'O depoimento mostra como uma rotina esportiva pode contribuir para disciplina, convivência, autoestima, concentração e bem-estar. Cada criança, porém, tem necessidades próprias: o jiu-jítsu não substitui diagnóstico, tratamento nem acompanhamento médico.',
      'Qualquer alteração ou suspensão de medicamentos deve ser decidida exclusivamente pelos profissionais de saúde responsáveis pela criança. O Projeto Mão Com Mão oferece apoio social e esportivo, sem prestar orientação médica.',
      'Assista ao vídeo, conheça esse testemunho e compartilhe o trabalho do Projeto Mão Com Mão. Cada visualização ajuda as aulas sociais de jiu-jítsu em Diadema a alcançar novas famílias. Oss!'
    ]
  },
  {
    slug: 'ultimo-treino-100-assinaturas-reforma-ginasio',
    title: 'Último treino reúne as turmas e abaixo-assinado alcança 100 assinaturas',
    seoTitle: '100 assinaturas pela reforma do ginásio em Diadema',
    excerpt:
      'As fotos do último treino registram a força das turmas do Projeto Mão Com Mão. A mobilização pela reforma do ginásio já alcançou 100 assinaturas.',
    keywords: [
      'reforma do ginásio em Diadema',
      'abaixo-assinado projeto social',
      '100 assinaturas',
      'jiu-jítsu social em Diadema',
      'Projeto Mão Com Mão'
    ],
    category: 'Comunidade',
    publishedAt: '2026-10-05',
    publishedLabel: '5 de outubro de 2026',
    eventDate: '2026-10-01',
    eventDateLabel: 'Quinta-feira, 1º de outubro de 2026',
    image: '/images/diario-ultimo-treino-100-assinaturas.jpg',
    imageAlt: 'Alunos e professores do Projeto Mão Com Mão reunidos no último treino de jiu-jítsu',
    imageOrientation: 'fourThree',
    storyImage: '/images/diario-ultimo-treino-turma-jovens.jpg',
    storyImageAlt: 'Turma de jovens e professores do Projeto Mão Com Mão reunidos após o treino',
    storyImageCaption: 'Mais uma turma reunida no tatame, mostrando o crescimento e a união do Projeto Mão Com Mão.',
    paragraphs: [
      'O último treino reuniu crianças, jovens, professores e familiares em mais uma noite de aprendizado, disciplina e convivência no tatame do Projeto Mão Com Mão.',
      'Além da força das turmas, celebramos uma conquista importante para a comunidade: o abaixo-assinado em apoio à reforma do Ginásio Rômulo Ducan Arante alcançou 100 assinaturas.',
      'A mobilização busca reforçar a necessidade de melhorias no espaço, para que alunos e professores tenham um ambiente mais seguro, adequado e preparado para receber as atividades esportivas e sociais.',
      'As 100 assinaturas não encerram o trabalho, mas demonstram participação popular e fortalecem o pedido de reforma. Cada apoio representa uma família que acredita no esporte como instrumento de oportunidade e transformação em Diadema.',
      'Seguiremos dialogando com a comunidade e buscando melhorias para o ginásio, para que o Projeto Mão Com Mão possa atender cada vez mais alunos com dignidade e segurança.'
    ]
  },
  {
    slug: 'treino-1000-polichinelos-superacao-jiu-jitsu',
    title: 'Nunca é o mesmo treino: desafio dos 1.000 polichinelos',
    seoTitle: 'Treino de jiu-jítsu com 1.000 polichinelos | Mão Com Mão',
    excerpt:
      'O novo vídeo do Projeto Mão Com Mão mostra um treino diferente, intenso e cheio de energia com o desafio dos 1.000 polichinelos.',
    keywords: [
      'treino de jiu-jítsu em Diadema',
      '1.000 polichinelos',
      'condicionamento físico no jiu-jítsu',
      'Projeto Mão Com Mão',
      'jiu-jítsu social'
    ],
    category: 'Vídeo',
    publishedAt: '2026-09-25',
    publishedLabel: '25 de setembro de 2026',
    eventDate: '2026-09-25',
    eventDateLabel: 'Sexta-feira, 25 de setembro de 2026',
    image: '/images/diario-video-treino-1000-polichinelos.jpg',
    imageAlt: 'Capa do vídeo Nunca é o mesmo treino de sempre, desafio dos 1.000 polichinelos, do Projeto Mão Com Mão',
    imageOrientation: 'wide',
    youtubeId: 'fbGBuOjWCo0',
    youtubeUrl: 'https://youtu.be/fbGBuOjWCo0',
    videoPublishedAt: '2026-09-25T07:00:12-03:00',
    paragraphs: [
      'No Projeto Mão Com Mão, cada aula pode trazer um desafio novo. O vídeo mais recente do nosso canal registra um treino intenso com o desafio dos 1.000 polichinelos.',
      'Além das técnicas do jiu-jítsu, exercícios de condicionamento ajudam os alunos a desenvolver resistência, coordenação, disciplina e força para superar limites com responsabilidade.',
      'A variedade das atividades mantém a turma motivada e mostra que evolução também nasce da persistência, da união e da disposição para encarar algo diferente.',
      'Assista ao vídeo, inscreva-se no canal e compartilhe o trabalho do Projeto Mão Com Mão. Cada visualização ajuda nossas aulas sociais de jiu-jítsu em Diadema a alcançar mais pessoas. Oss!'
    ]
  },
  {
    slug: 'arrecadacao-alimentos-avancando-outubro-2026',
    title: 'Arrecadação de alimentos está avançando: participe até 29 de outubro',
    seoTitle: 'Arrecadação de alimentos avança em Diadema | Mão Com Mão',
    excerpt:
      'A arrecadação de alimentos do Projeto Mão Com Mão está avançando com o apoio da comunidade. As doações podem ser entregues até 29 de outubro de 2026.',
    keywords: [
      'arrecadação de alimentos em Diadema',
      'doação de alimentos não perecíveis',
      'Projeto Mão Com Mão',
      'campanha solidária em Diadema',
      '29 de outubro de 2026'
    ],
    category: 'Campanha',
    publishedAt: '2026-09-25',
    publishedLabel: '25 de setembro de 2026',
    eventDate: '2026-10-29',
    eventDateLabel: 'Encerramento: quinta-feira, 29 de outubro de 2026',
    image: '/images/diario-arrecadacao-alimentos-avancando.jpg',
    imageAlt: 'A arrecadação de alimentos está avançando com a participação dos alunos, professores e famílias do Projeto Mão Com Mão',
    imageOrientation: 'fourThree',
    paragraphs: [
      'A arrecadação de alimentos do Projeto Mão Com Mão está avançando. A participação dos alunos, professores, famílias e apoiadores mostra mais uma vez a força da nossa comunidade quando todos caminham juntos.',
      'Seguimos recebendo alimentos não perecíveis, como arroz, feijão, macarrão, leite longa vida, óleo e enlatados dentro do prazo de validade. Cada item doado ajudará famílias que precisam de apoio.',
      'A campanha termina na quinta-feira, 29 de outubro de 2026. Ainda há tempo para participar, mobilizar amigos e contribuir com essa corrente de solidariedade.',
      'Para combinar a entrega dos alimentos, fale com Daniel pelo WhatsApp disponível no site. Juntos podemos ampliar o resultado da campanha e ajudar ainda mais famílias de Diadema.'
    ]
  },
  {
    slug: 'campanha-arrecadacao-alimentos-outubro-2026',
    title: 'Campanha de arrecadação de alimentos: doe até 29 de outubro',
    seoTitle: 'Arrecadação de alimentos em Diadema | Mão Com Mão',
    excerpt:
      'O Projeto Mão Com Mão está arrecadando alimentos não perecíveis para ajudar famílias. A campanha será encerrada na quinta-feira, 29 de outubro de 2026.',
    keywords: [
      'arrecadação de alimentos em Diadema',
      'doação de alimentos',
      'campanha solidária',
      'Projeto Mão Com Mão',
      'ajudar famílias em Diadema'
    ],
    category: 'Campanha',
    publishedAt: '2026-09-19',
    publishedLabel: '19 de setembro de 2026',
    eventDate: '2026-10-29',
    eventDateLabel: 'Encerramento: quinta-feira, 29 de outubro de 2026',
    image: '/images/diario-campanha-arrecadacao-alimentos-2026.jpg',
    imageAlt: 'Arte da campanha de arrecadação de alimentos do Projeto Mão Com Mão',
    imageOrientation: 'portrait',
    paragraphs: [
      'O Projeto Mão Com Mão iniciou uma campanha de arrecadação de alimentos não perecíveis para apoiar famílias que precisam de ajuda em nossa comunidade.',
      'Podem ser doados itens como arroz, feijão, macarrão, leite longa vida, óleo, enlatados e outros alimentos dentro do prazo de validade. Cada contribuição, independentemente da quantidade, fará diferença na mesa de uma família.',
      'A campanha seguirá até a última quinta-feira de outubro e será encerrada no dia 29 de outubro de 2026. Até essa data, queremos mobilizar alunos, familiares, professores, parceiros e toda a comunidade de Diadema.',
      'Para combinar a entrega dos alimentos, entre em contato com Daniel pelo WhatsApp disponível nesta página. Juntos podemos ajudar mais famílias e mostrar que solidariedade também faz parte do nosso maior combate.'
    ]
  },
  {
    slug: 'treino-com-bola-aprendendo-triangulo-jiu-jitsu',
    title: 'Treino com bola: aprendendo triângulo no jiu-jítsu',
    seoTitle: 'Treino de triângulo no jiu-jítsu infantil | Mão Com Mão',
    excerpt:
      'No vídeo mais recente do Projeto Mão Com Mão, a turma aprende o triângulo no jiu-jítsu com uma atividade dinâmica, divertida e adaptada para os alunos.',
    keywords: [
      'triângulo no jiu-jítsu',
      'jiu-jítsu infantil em Diadema',
      'treino de jiu-jítsu com bola',
      'Projeto Mão Com Mão',
      'aulas gratuitas de jiu-jítsu'
    ],
    category: 'Vídeo',
    publishedAt: '2026-09-19',
    publishedLabel: '19 de setembro de 2026',
    eventDate: '2026-09-18',
    eventDateLabel: 'Sexta-feira, 18 de setembro de 2026',
    image: '/images/diario-video-treino-bola-triangulo.jpg',
    imageAlt: 'Capa do vídeo Treino com bola, aprendendo triângulo no jiu-jítsu, do Projeto Mão Com Mão',
    imageOrientation: 'wide',
    youtubeId: 'D7qBQ7oqMCc',
    youtubeUrl: 'https://youtu.be/D7qBQ7oqMCc',
    videoPublishedAt: '2026-09-18T16:16:40-03:00',
    paragraphs: [
      'O vídeo mais recente do canal Mão Com Mão mostra uma aula diferente e divertida: o uso da bola como apoio para ensinar o triângulo, uma técnica importante do jiu-jítsu.',
      'Atividades dinâmicas ajudam os alunos a compreender movimentos, posicionamento e coordenação de maneira mais leve, mantendo a atenção da turma e tornando o aprendizado mais envolvente.',
      'O Projeto Mão Com Mão oferece aulas gratuitas de jiu-jítsu para crianças e jovens em Diadema, promovendo disciplina, respeito, inclusão e desenvolvimento por meio do esporte.',
      'Assista ao vídeo, inscreva-se no canal e compartilhe com outras famílias. Cada visualização ajuda nosso projeto a alcançar mais pessoas. Oss!'
    ]
  },
  {
    slug: 'chuva-infiltracao-treino-cancelado-novo-espaco',
    title: 'A chuva interrompe o treino e reforça a busca por um novo espaço',
    seoTitle: 'Chuva cancela treino de jiu-jítsu infantil em Diadema',
    excerpt:
      'A infiltração na sala voltou a impedir o treino do Projeto Mão Com Mão. O episódio reforça a necessidade de um espaço novo, seguro e adequado para as turmas.',
    keywords: [
      'treino de jiu-jítsu cancelado pela chuva',
      'infiltração em projeto social',
      'jiu-jítsu infantil em Diadema',
      'Projeto Mão Com Mão',
      'novo espaço para projeto social'
    ],
    category: 'Vídeo',
    publishedAt: '2026-09-12',
    publishedLabel: '12 de setembro de 2026',
    eventDate: '2026-09-11',
    eventDateLabel: 'Sexta-feira, 11 de setembro de 2026',
    image: '/images/diario-video-treino-cancelado-chuva.jpg',
    imageAlt: 'Capa do vídeo Treino cancelado por causa da chuva, do Projeto Mão Com Mão',
    imageOrientation: 'wide',
    storyImage: '/images/diario-infiltracao-busca-novo-espaco.jpg',
    storyImageAlt: 'Alunos e professores do Projeto Mão Com Mão reunidos no espaço atual de treinamento',
    storyImageCaption: 'Uma das turmas do Projeto Mão Com Mão reunida no espaço atual de treinamento.',
    youtubeId: 'mLha5vpyDpw',
    youtubeUrl: 'https://youtu.be/mLha5vpyDpw',
    videoPublishedAt: '2026-09-11T07:00:19-03:00',
    paragraphs: [
      'Quando chove, o Projeto Mão Com Mão enfrenta um problema recorrente: a sala apresenta infiltrações. Desta vez, a situação impediu a realização do treino e a atividade precisou ser cancelada.',
      'A segurança e o bem-estar dos alunos são prioridades. Com a entrada de água, fica difícil manter o tatame e o ambiente nas condições adequadas para receber crianças, jovens, professores e famílias.',
      'Ao mesmo tempo, nossas turmas continuam crescendo. A foto mostra uma das turmas atendidas pelo projeto e ajuda a dimensionar o quanto precisamos de uma estrutura maior, protegida da chuva e preparada para acolher todos com segurança.',
      'Por isso, seguimos em busca de um novo espaço em Diadema: coberto, seguro e adequado para dar continuidade às aulas gratuitas de jiu-jítsu e ampliar o impacto social do Projeto Mão Com Mão.',
      'Assista ao vídeo e compartilhe esta história. O apoio da comunidade, de empresas e de parceiros pode nos ajudar a encontrar um novo local e evitar que a chuva interrompa novamente o desenvolvimento dos nossos atletas. Oss!'
    ]
  },
  {
    slug: 'treino-infantil-jiu-jitsu-gratuito-diadema',
    title: 'Treino infantil de jiu-jítsu gratuito em Diadema',
    seoTitle: 'Jiu-jítsu infantil gratuito em Diadema | Mão Com Mão',
    excerpt:
      'Conheça o treino infantil de jiu-jítsu gratuito do Projeto Mão Com Mão em Diadema (SP), com aulas para crianças que promovem disciplina, respeito e inclusão.',
    keywords: [
      'jiu-jítsu infantil gratuito em Diadema',
      'aulas de jiu-jítsu para crianças',
      'Projeto Mão Com Mão',
      'esporte social em Diadema',
      'treino infantil de jiu-jítsu'
    ],
    category: 'Vídeo',
    publishedAt: '2026-09-05',
    publishedLabel: '5 de setembro de 2026',
    eventDate: '2026-09-04',
    eventDateLabel: 'Sexta-feira, 4 de setembro de 2026',
    image: '/images/diario-segundo-video-jiu-jitsu-infantil-diadema.jpg',
    imageAlt: 'Capa do segundo vídeo do Projeto Mão Com Mão sobre treino infantil de jiu-jítsu gratuito em Diadema',
    imageOrientation: 'wide',
    youtubeId: 'rmQZDAjKLkI',
    youtubeUrl: 'https://youtu.be/rmQZDAjKLkI',
    videoPublishedAt: '2026-09-04T07:00:30-03:00',
    paragraphs: [
      'O segundo vídeo oficial do canal do Projeto Mão Com Mão apresenta nosso treino infantil de jiu-jítsu gratuito em Diadema, São Paulo.',
      'As aulas ajudam crianças e jovens a desenvolver disciplina, respeito, confiança, convivência e hábitos saudáveis por meio do esporte, em um ambiente de acolhimento e inclusão social.',
      'O projeto realiza suas atividades no Ginásio Rômulo Duncan Arantes, localizado na Avenida Casa Grande, 485, em Diadema. Nossa missão é ampliar o acesso ao jiu-jítsu e transformar vidas dentro e fora do tatame.',
      'Assista ao vídeo, inscreva-se no canal e compartilhe com outras famílias de Diadema que procuram aulas gratuitas de jiu-jítsu para crianças. Cada visualização ajuda o trabalho do Mão Com Mão a alcançar mais pessoas. Oss!'
    ]
  },
  {
    slug: 'turma-crescendo-em-busca-de-novo-espaco',
    title: 'Três turmas cheias e um novo desafio: precisamos de mais espaço',
    excerpt:
      'A foto registra a turma das 19h, mas outras duas turmas de porte semelhante também treinaram na quinta-feira, reforçando a necessidade de um local maior.',
    category: 'Comunidade',
    publishedAt: '2026-09-05',
    publishedLabel: '5 de setembro de 2026',
    eventDate: '2026-09-03',
    eventDateLabel: 'Quinta-feira, 3 de setembro de 2026',
    image: '/images/diario-turma-crescendo-novo-espaco.jpg',
    imageAlt: 'Turma das 19h e professores do Projeto Mão Com Mão reunidos após a aula de jiu-jítsu',
    imageOrientation: 'fourThree',
    paragraphs: [
      'Na última quinta-feira, 3 de setembro, o Projeto Mão Com Mão realizou três turmas de jiu-jítsu. A foto desta matéria registra especificamente o treino das 19h, que encheu o tatame de energia, aprendizado e união.',
      'Além da turma das 19h, outras duas turmas de porte semelhante também participaram das atividades no mesmo dia. Juntas, elas mostram como o projeto continua crescendo, conquistando a confiança das famílias e alcançando cada vez mais crianças e jovens da nossa comunidade.',
      'Esse crescimento é motivo de muita alegria, mas também traz um novo desafio: o espaço atual está ficando pequeno para receber todos com o conforto, a segurança e a estrutura que nossos atletas merecem.',
      'Por isso, o projeto está em busca de um novo local, mais amplo e adequado, onde possamos acolher mais crianças, fortalecer as turmas e ampliar as atividades oferecidas às famílias.',
      'Cada aluno que chega confirma que o esporte transforma vidas. Com união, apoio da comunidade e novas parcerias, seguiremos trabalhando para que o Mão Com Mão tenha um espaço à altura dos sonhos que estão crescendo dentro do tatame. Oss!'
    ]
  },
  {
    slug: 'primeiro-video-canal-jiu-jitsu-infantil',
    title: 'Nosso primeiro vídeo no YouTube: jiu-jítsu infantil em ação',
    excerpt:
      'O Projeto Mão Com Mão estreia seu canal no YouTube com uma aula de jiu-jítsu para crianças, levando a energia do tatame para ainda mais pessoas.',
    category: 'Vídeo',
    publishedAt: '2026-08-29',
    publishedLabel: '29 de agosto de 2026',
    eventDate: '2026-08-29',
    eventDateLabel: 'Sábado, 29 de agosto de 2026',
    image: '/images/diario-primeiro-video-youtube.jpg',
    imageAlt: 'Capa do primeiro vídeo do canal Mão Com Mão no YouTube sobre jiu-jítsu infantil',
    imageOrientation: 'wide',
    youtubeId: 'XVtawvIS5Pk',
    youtubeUrl: 'https://youtu.be/XVtawvIS5Pk',
    paragraphs: [
      'Este é um marco especial para o Projeto Mão Com Mão: publicamos o primeiro vídeo do nosso canal no YouTube.',
      'A estreia apresenta uma aula de jiu-jítsu infantil e leva para o ambiente digital um pouco da alegria, da disciplina e do aprendizado que fazem parte da rotina das nossas crianças no tatame.',
      'O canal será mais uma forma de aproximar famílias, apoiadores e a comunidade do trabalho realizado pelo projeto. Assista, compartilhe e acompanhe os próximos capítulos dessa história. Oss!'
    ]
  },
  {
    slug: 'familias-unidas-futuro-projeto-2027',
    title: 'Famílias e projeto unidos por um novo futuro em 2027',
    excerpt:
      'Reunião com os pais reforça o incentivo aos atletas, o compromisso com o projeto e os planos para conquistar um espaço próprio.',
    category: 'Comunidade',
    publishedAt: '2026-08-13',
    publishedLabel: '13 de agosto de 2026',
    eventDate: '2026-08-13',
    eventDateLabel: 'Quinta-feira, 13 de agosto de 2026',
    image: '/images/diario-reuniao-pais-2027.jpg',
    imageAlt: 'Pais, responsáveis e professores reunidos com o Projeto Mão Com Mão em Diadema',
    imageOrientation: 'wide',
    paragraphs: [
      'O Projeto Mão Com Mão realizou uma reunião com pais e responsáveis para fortalecer o incentivo aos atletas e aproximar ainda mais as famílias da rotina do projeto.',
      'Durante o encontro, conversamos sobre a importância da participação de cada família no desenvolvimento dos alunos, dentro e fora do tatame. O apoio dos pais, a presença nas atividades e o compromisso com os valores do projeto são fundamentais para a evolução esportiva e pessoal de cada atleta.',
      'Também firmamos uma parceria para os próximos passos do Mão Com Mão, unindo pais, responsáveis e iniciativa privada. O objetivo é ampliar a estrutura do projeto e trabalhar pela conquista de um espaço próprio em 2027, preparado para receber nossos alunos e desenvolver novas ações para a comunidade.',
      'Essa união representa uma evolução significativa para a causa do esporte em Diadema. Com planejamento, participação das famílias e apoio de parceiros, muitas coisas boas serão realizadas em 2027. Seguimos construindo esse futuro juntos, mão com mão.'
    ]
  },
  {
    slug: 'voltamos-as-aulas-treino-e-pizza',
    title: 'Voltamos às aulas: treino e pizza',
    excerpt:
      'O segundo semestre começou com treino no tatame e uma confraternização com pizza para a turma.',
    category: 'Comunidade',
    publishedAt: '2026-08-07',
    publishedLabel: '7 de agosto de 2026',
    eventDate: '2026-08-06',
    eventDateLabel: 'Quinta-feira, 6 de agosto de 2026',
    image: '/images/diario-volta-treino-pizza.jpg',
    imageAlt: 'Alunos do Projeto Mão Com Mão reunidos ao redor das pizzas depois do treino',
    imageOrientation: 'portrait',
    paragraphs: [
      'Voltamos às aulas! Na quinta-feira, 6 de agosto, a turma do Projeto Mão Com Mão iniciou o segundo semestre de 2026 com muito treino e energia no tatame.',
      'Depois da aula, os alunos participaram de uma confraternização com pizza, celebrando o reencontro, a amizade e mais uma etapa da nossa caminhada.',
      'Treino, união e alegria para começar o semestre com força. Oss!'
    ]
  },
  {
    slug: 'volta-as-aulas-segundo-semestre-2026',
    title: 'Volta às aulas de Jiu-jítsu — segundo semestre de 2026',
    excerpt:
      'O Projeto Mão Com Mão retoma as aulas de Jiu-jítsu na quinta-feira, 6 de agosto.',
    category: 'Comunicado',
    publishedAt: '2026-07-31',
    publishedLabel: '31 de julho de 2026',
    eventDate: '2026-08-06',
    eventDateLabel: 'Quinta-feira, 6 de agosto de 2026',
    image: '/images/turma-patrocinio-2.jpg',
    imageAlt: 'Alunos e professores do Projeto Mão Com Mão reunidos no tatame',
    paragraphs: [
      'O Projeto Social Mão Com Mão informa que as aulas de Jiu-jítsu do segundo semestre de 2026 retornam no dia 6 de agosto, quinta-feira.',
      'Será o início de mais uma etapa de aprendizado, disciplina, respeito e união para nossos alunos, professores e famílias. Esperamos toda a comunidade para seguirmos crescendo juntos.',
      'Oss!'
    ]
  }
];

export function getDiarioPost(slug: string) {
  return diarioPosts.find((post) => post.slug === slug);
}
