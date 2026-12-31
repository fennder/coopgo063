import newsAppImg from '../assets/images/news_app_coop63_1788912399020.webp';
import driverInCarImg from '../assets/images/motorista_camisa_branca_1794492908369.webp';
import supermarketImg from '../assets/images/supermercado_camisa_verde_1794493072031.webp';
import stjDriverImg from '../assets/images/coop63_stj_decisao_motorista_1794945412714.webp';
import corporateHeroImg from '../assets/images/hero_coop63_branded.webp';
import driverCycleImg from '../assets/images/motorista_ciclo_tenso_1796738517848.webp';
import fragataAchievementImg from '../assets/images/conquista_fragata_camisa_branca_1796921334371.webp';
import driverCoopShirtImg from '../assets/images/motorista_camisa_coop63_1794501549713.webp';
import passengerNaturalImg from '../assets/images/passageira_natural_1791509954174.webp';
import coop63FutureRoadImg from '../assets/images/coop63_rumo_2027_futuro_1797453682669.jpg';
import coop63DriverIosImg from '../assets/images/coop63_motorista_ios_iphone_1797753590633.jpg';

export type NewsCategory = 'Comunicado' | 'Motoristas' | 'Passageiros' | 'Coop63' | 'Promoções';
export type NewsStatus = 'Publicado' | 'Revisar' | 'Rascunho';

export interface NewsItem {
  id: number;
  slug: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  category: NewsCategory;
  categories?: NewsCategory[];
  title: string;
  summary: string;
  content: string[];
  date: string;
  isoDate: string;
  readTime: string;
  status: NewsStatus;
}

export const newsArticles: NewsItem[] = [
  {
    id: 24,
    slug: 'parceria-bem-corretora-bp-seguradora-desconto-seguro-automotivo-cooperados-coop63',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_18.20.47_2c6e622b.jpeg',
    imageFit: 'contain',
    status: 'Publicado',
    category: 'Motoristas',
    categories: ['Motoristas'],
    title: 'Parceria COOP63, BEM Corretora e BP Seguradora oferece mais de 20% de desconto em seguro automotivo para cooperados',
    summary: 'Segurança para seu veículo e tranquilidade para sua jornada: motoristas cooperados da COOP63 contam com mais de 20% de desconto em todas as mensalidades e atendimento exclusivo com a corretora Thayná Andrade.',
    content: [
      'Ser cooperado da COOP63 tem vantagens que vão além do dia a dia nas corridas. Em uma parceria especial com a BEM Corretora e a BP Seguradora, os motoristas cooperados agora contam com condições exclusivas para proteger o seu veículo com mais tranquilidade e economia.',
      'Com o lema “Segurança para seu veículo. Tranquilidade para sua jornada!”, a iniciativa garante mais de 20% de desconto em todas as mensalidades do seguro automotivo, oferecendo proteção real para quem está sempre na estrada.',
      '### Principais benefícios para cooperados COOP63',
      '• Mais de 20% de desconto em todas as mensalidades;\n• Seguro Automotivo com condições especiais para proteger o seu veículo;\n• Atendimento personalizado e dedicado aos motoristas da cooperativa;\n• Condições exclusivas para cooperados COOP63.',
      '### Atendimento exclusivo para cooperados',
      'Todo o atendimento aos motoristas cooperados da COOP63 é conduzido de forma exclusiva pela corretora Thayná Andrade, da BEM Corretora, garantindo orientação clara e ágil na contratação e no suporte do seu seguro.',
      'WhatsApp para atendimento e cotações: (31) 9555-7711 — https://wa.me/553195557711',
      'Instagram da parceira: https://www.instagram.com/thaynaseguros',
      'PARTNER:7',
      'Dirija com mais tranquilidade! Conte com a COOP63, a BEM Corretora e a BP Seguradora para seguir protegido em cada viagem.'
    ],
    date: '30 de dezembro de 2026',
    isoDate: '2026-12-30',
    readTime: '2 min de leitura'
  },
  {
    id: 23,
    slug: 'regulamento-campanha-viaje-mais-conheca-o-tocantins-2027-jalapao-serras-gerais',
    image: '/assets/aistudio/coop63_coopergecet_640x480_alta_definicao_633bbe30.png',
    status: 'Publicado',
    category: 'Promoções',
    categories: ['Promoções'],
    title: 'Regulamento da Campanha “Viaje Mais, Conheça o Tocantins!” — Edição 2027',
    summary: 'Programa de descontos em pacotes turísticos para o Jalapão e as Serras Gerais: edição 2027. Confira na íntegra o regulamento oficial da campanha promovida pela COOP63 em parceria com a COOPERGECET.',
    content: [
      'PDF:/assets/aistudio/Regulamento_Viaje_Mais_COOP63_2027_-_ABNT_0149d61a.pdf | Regulamento Oficial Completo (PDF — 8 páginas) | Campanha “Viaje Mais, Conheça o Tocantins!” — Edição 2027',
      'COOPGO63 – COOPERATIVA DE TRANSPORTE PRIVADO DE PASSAGEIROS DO ESTADO DO TOCANTINS',
      'REGULAMENTO DA CAMPANHA “VIAJE MAIS, CONHEÇA O TOCANTINS!”\nPrograma de descontos em pacotes turísticos para o Jalapão e as Serras Gerais: edição 2027',
      '### 1 IDENTIFICAÇÃO E FINALIDADE',
      '1.1 A campanha “Viaje Mais, Conheça o Tocantins!” (Campanha) é promovida pela COOPGO63 – Cooperativa de Transporte Privado de Passageiros do Estado do Tocantins, inscrita no CNPJ sob o nº 68.699.797/0001-09, com sede na Quadra ARSE 51, Alameda 13, QI K, s/n, Lote 08, Sala 01, Plano Diretor Sul, CEP 77021-680, Palmas, TO, que atua sob o nome de divulgação COOP63 (Organizadora), em parceria com a COOPERGECET – Cooperativa dos Guias, Empresários e Guias Ambientais do Estado do Tocantins, inscrita no CNPJ sob o nº 41.346.998/0001-68, com sede no Res. Coqueirinho (Chácara Pica Pau), nº 16, Taquaruçu Grande, CEP 77249-899, Palmas, TO (Parceira Turística).',
      '1.2 A Campanha tem por finalidade incentivar o uso do aplicativo COOP63 e reconhecer a frequência dos passageiros, por meio de descontos na compra de pacotes turísticos participantes, com destino ao Jalapão e às Serras Gerais, no estado do Tocantins.',
      '1.3 A participação é gratuita. O participante paga apenas o preço regular das corridas que solicitar e, se contratar o pacote turístico, o valor correspondente.',
      '1.4 O desconto é concedido a todo participante que alcançar uma das faixas da seção 5, sem sorteio, concurso, classificação entre participantes ou limite de beneficiados.',
      '### 2 PERÍODO DA CAMPANHA',
      '2.1 O período de apuração vai da 0h de 1º de janeiro de 2027 às 23h59 de 31 de dezembro de 2027, no horário oficial de Brasília.',
      '2.2 Somente serão computadas as corridas finalizadas dentro do período indicado em 2.1.',
      '2.3 Durante a Campanha, a Organizadora divulgará resultados mensais, na forma da seção 7.',
      '### 3 PARTICIPAÇÃO',
      '3.1 Poderá participar qualquer pessoa física, passageira do aplicativo COOP63, que tenha cadastro individual, ativo e regular durante a apuração e no momento da utilização do benefício.',
      '3.2 A contagem é individual, por conta de passageiro. Não é permitido somar corridas de contas distintas, ainda que pertencentes a pessoas da mesma família, grupo ou domicílio.',
      '3.3 O participante deverá fornecer informações verdadeiras e manter seus dados cadastrais atualizados, para fins de comunicação, validação e uso do desconto.',
      '3.4 A participação implica ciência e aceitação deste Regulamento, sem prejuízo dos direitos previstos na legislação.',
      '### 4 CORRIDAS VÁLIDAS E FORMA DE CONTAGEM',
      '4.1 É válida somente a corrida solicitada pelo aplicativo COOP63 e registrada no sistema como finalizada.',
      '4.2 Cada corrida válida corresponde a 1 (uma) unidade na contagem anual.',
      '4.3 Não serão computadas as corridas:\na) canceladas ou não realizadas;\nb) interrompidas sem finalização;\nc) estornadas;\nd) duplicadas;\ne) simuladas, artificiais ou identificadas como fraudulentas.',
      '4.4 A contagem será feita com base nos registros eletrônicos oficiais do aplicativo COOP63. Em caso de divergência, a Organizadora analisará os registros técnicos disponíveis e as informações apresentadas pelo participante, na forma da seção 7.',
      '4.5 A Organizadora poderá desconsiderar registros com indícios objetivos de irregularidade, mediante análise fundamentada, assegurada ao participante a possibilidade de apresentar esclarecimentos.',
      '### 5 FAIXAS DE DESCONTO',
      '5.1 O desconto será definido pelo total de corridas válidas acumuladas na conta do participante desde o início do período de apuração, conforme a Tabela 1. A contagem é acumulada e não recomeça a cada mês.',
      'TABLE:Tabela 1 – Desconto por faixa de corridas válidas\nCorridas válidas no ano | Desconto no pacote turístico\nDe 30 a 49 | 5%\nDe 50 a 69 | 10%\n70 ou mais | 15%\nFonte: elaborada pela Organizadora (2026).',
      '5.2 O participante terá direito somente ao percentual da maior faixa alcançada. Os percentuais não se somam: o desconto de 15%, por exemplo, substitui os de 5% e 10%.',
      '5.3 As corridas continuam a ser computadas depois de alcançada uma faixa, para enquadramento na faixa superior. Não há limite máximo de corridas. O Apêndice A traz exemplos de enquadramento.',
      '5.4 O percentual será calculado sobre o preço-base do pacote turístico participante, antes de taxas ou serviços opcionais que não integrem esse preço, salvo condição mais favorável oferecida pela Parceira Turística.',
      '### 6 UTILIZAÇÃO DO DESCONTO',
      '6.1 Cada participante poderá utilizar o desconto uma única vez, em 1 (um) pacote turístico participante, mediante validação do benefício pela Organizadora e pela Parceira Turística.',
      '6.2 O desconto é pessoal e intransferível, vinculado ao CPF e à conta do participante. Não pode ser vendido, cedido, doado ou transferido a terceiros.',
      '6.3 O desconto não pode ser convertido em dinheiro, crédito em conta, saldo no aplicativo ou qualquer outra forma de pagamento.',
      '6.4 O desconto não é cumulativo com outros cupons, promoções, descontos, tarifas especiais ou condições comerciais da Parceira Turística, salvo autorização expressa e escrita da Organizadora e da Parceira Turística.',
      '6.5 O desconto será aplicado somente aos pacotes turísticos previamente identificados como participantes da Campanha e comercializados pela Parceira Turística. A relação de pacotes, preços, roteiros, datas, disponibilidade e itens incluídos será informada ao participante antes da contratação.',
      '6.6 O desconto não implica gratuidade do pacote. O participante pagará o valor restante e as despesas não incluídas no pacote.',
      '6.7 A contratação, a reserva, o pagamento, o cancelamento, a remarcação, o embarque e a execução do passeio seguirão as condições apresentadas pela Parceira Turística no momento da contratação, sem prejuízo dos direitos assegurados pela legislação.',
      '6.8 O uso do desconto está sujeito à disponibilidade de vagas e datas dos pacotes participantes. Alcançar uma faixa não garante vaga em data específica.',
      '6.9 O desconto poderá ser solicitado a partir da comunicação do resultado mensal em que a faixa for reconhecida e utilizado no decorrer de todo o ano de 2027, até a data-limite de 31 de março de 2028. Depois dessa data, perderá a validade, ressalvadas as hipóteses legais e os casos em que a impossibilidade de uso seja imputável à Organizadora ou à Parceira Turística.',
      '6.10 Será aplicado o percentual da faixa reconhecida no momento da confirmação da reserva. O participante pode usar o desconto já alcançado ou aguardar para alcançar uma faixa superior. Depois de utilizado o desconto, as corridas seguintes não geram novo desconto nem complemento de percentual nesta edição da Campanha.',
      '6.11 A reserva somente será considerada confirmada após a aceitação expressa da Parceira Turística e o cumprimento das condições de pagamento informadas ao participante.',
      '### 7 CONFERÊNCIA, DIVULGAÇÃO E CONTESTAÇÃO',
      '7.1 A apuração será mensal e acumulada, com base nos registros do aplicativo COOP63.',
      '7.2 Até o dia 15 de cada mês, a Organizadora comunicará individualmente ao participante, pelos canais oficiais, o total de corridas válidas acumuladas até o último dia do mês anterior e a faixa de desconto alcançada. O primeiro resultado será comunicado até 15 de fevereiro de 2027, e o último, até 15 de janeiro de 2028.',
      '7.3 O participante poderá pedir a revisão da contagem em até 10 (dez) dias corridos após cada comunicação mensal, indicando os dados necessários para identificar as corridas questionadas.',
      '7.4 A Organizadora analisará o pedido com base nos registros disponíveis e comunicará a conclusão ao participante por canal oficial de atendimento.',
      '7.5 A ausência de contestação no prazo não afasta direitos assegurados pela legislação.',
      '### 8 PREVENÇÃO A FRAUDES E EXCLUSÃO',
      '8.1 É vedada qualquer tentativa de manipular a contagem, inclusive por meio de:\na) corridas simuladas;\nb) uso indevido de contas;\nc) combinações artificiais;\nd) duplicidade de registros;\ne) qualquer outra conduta destinada a obter vantagem indevida.',
      '8.2 Havendo indícios consistentes de fraude ou de violação deste Regulamento, a Organizadora poderá suspender preventivamente a validação do desconto enquanto realiza a apuração.',
      '8.3 Confirmada a irregularidade, o participante poderá ser excluído da Campanha e perder o desconto, mediante comunicação fundamentada, assegurada a possibilidade prévia de apresentar esclarecimentos.',
      '8.4 A exclusão não prejudica a adoção das medidas legais cabíveis.',
      '### 9 RESPONSABILIDADES',
      '9.1 Compete à Organizadora administrar a Campanha, contabilizar as corridas registradas no aplicativo, validar a faixa de desconto e comunicar ao participante o benefício alcançado.',
      '9.2 Compete à Parceira Turística disponibilizar os pacotes participantes; informar previamente preços, roteiros, datas, disponibilidade, serviços incluídos e condições de contratação; aplicar o desconto validado; e executar os serviços turísticos contratados.',
      '9.3 A Parceira Turística responde pela execução do passeio, pela segurança operacional e pelos guias, transporte, reservas e demais serviços turísticos que prestar ou comercializar, sem prejuízo das responsabilidades previstas na Lei nº 8.078, de 11 de setembro de 1990 (Código de Defesa do Consumidor) (Brasil, 1990).',
      '9.4 Somente serão anunciados como incluídos no pacote os serviços, refeições, transporte, ingressos, taxas, hospedagem e outros itens confirmados formalmente pela Parceira Turística.',
      '9.5 Eventuais alterações de roteiro, datas ou serviços serão comunicadas ao participante com antecedência razoável, observados os direitos previstos na legislação.',
      '### 10 PROTEÇÃO DE DADOS PESSOAIS',
      '10.1 Os dados pessoais dos participantes serão tratados para administrar a Campanha, identificar contas, contabilizar corridas, validar descontos, prevenir fraudes, realizar comunicações e viabilizar a contratação do pacote e o uso do desconto.',
      '10.2 Serão compartilhados com a Parceira Turística apenas os dados estritamente necessários à validação do desconto e à contratação do pacote.',
      '10.3 O tratamento observará a Lei nº 13.709, de 14 de agosto de 2018 (Lei Geral de Proteção de Dados Pessoais – LGPD) (Brasil, 2018), os princípios da finalidade, adequação, necessidade, transparência e segurança e os direitos dos titulares.',
      '10.4 O participante poderá exercer seus direitos relativos aos dados pessoais pelos canais indicados na seção 13.',
      '### 11 ALTERAÇÃO, SUSPENSÃO OU ENCERRAMENTO',
      '11.1 A Campanha poderá ser suspensa, alterada ou encerrada antecipadamente por força maior, determinação de autoridade competente ou outra causa justificada que inviabilize sua continuidade, mediante comunicação pelos canais oficiais. Ficam preservadas as faixas de desconto já alcançadas até a data da comunicação.',
      '11.2 Qualquer alteração deste Regulamento será divulgada de forma clara, com indicação da data de início de sua eficácia, sem aplicação retroativa prejudicial aos participantes.',
      '11.3 Se alguma disposição for considerada inválida ou inexequível, as demais permanecerão em vigor, na extensão permitida pela legislação.',
      '### 12 DISPOSIÇÕES GERAIS',
      '12.1 A participação na Campanha não cria vínculo empregatício, societário, associativo ou de representação entre o participante e a Organizadora ou a Parceira Turística.',
      '12.2 Este Regulamento ficará disponível no site oficial da COOP63 antes e durante a Campanha e até o fim do prazo indicado em 6.9.',
      '12.3 Os casos omissos serão analisados pela Organizadora e pela Parceira Turística, respeitados a legislação aplicável e os direitos dos consumidores.',
      '### 13 CANAIS DE ATENDIMENTO',
      '13.1 Dúvidas, pedidos de revisão da contagem, solicitações sobre dados pessoais e pedidos de utilização do desconto deverão ser encaminhados pelos canais oficiais da COOP63:\na) site: coop63.coop.br;\nb) Instagram: @coop63.oficial;\nc) WhatsApp: (63) 98498-4085.',
      'Palmas, TO, 31 de dezembro de 2026.',
      'COOPGO63 – Cooperativa de Transporte Privado de Passageiros do Estado do Tocantins\nCNPJ nº 68.699.797/0001-09',
      '### APÊNDICE A – EXEMPLOS DE ENQUADRAMENTO',
      'Nos exemplos a seguir, contam somente as corridas finalizadas e validadas no sistema COOP63:',
      'a) passageiro com 28 corridas no ano: não alcança faixa de desconto;\nb) passageiro com 42 corridas no ano: tem 5% de desconto em um pacote participante;\nc) passageiro com 63 corridas no ano: tem 10% de desconto em um pacote participante;\nd) passageiro com 95 corridas no ano: tem 15% de desconto em um pacote participante, percentual que substitui os das faixas anteriores;\ne) passageiro que alcança 30 corridas em abril e usa o desconto de 5% em junho: não recebe novo desconto, mesmo que depois alcance 50 ou 70 corridas;\nf) passageiro que alcança 30 corridas em abril, não usa o desconto e chega a 70 corridas em setembro: pode usar 15% em um pacote participante.',
      'PDF:/assets/aistudio/Regulamento_Viaje_Mais_COOP63_2027_-_ABNT_0149d61a.pdf | Regulamento Oficial Completo (PDF — 8 páginas) | Campanha “Viaje Mais, Conheça o Tocantins!” — Edição 2027'
    ],
    date: '28 de dezembro de 2026',
    isoDate: '2026-12-28',
    readTime: '8 min de leitura'
  },
  {
    id: 22,
    slug: 'aplicativo-coop63-motorista-disponivel-para-ios-iphone-app-store',
    image: coop63DriverIosImg,
    status: 'Publicado',
    category: 'Motoristas',
    categories: ['Motoristas'],
    title: 'App Coop63 Motorista já está disponível para iPhone (iOS) na Apple App Store',
    summary: 'Atendendo a um pedido frequente da categoria, o aplicativo oficial Coop63 Motorista acaba de chegar à Apple App Store para usuários de iPhone (iOS), facilitando a entrada de novos cooperados e ampliando a frota em Palmas.',
    content: [
      'A Coop63 acaba de dar mais um passo importante para facilitar o dia a dia de quem dirige pela cooperativa: o aplicativo oficial Coop63 Motorista já está disponível para download em iPhone (iOS) diretamente na Apple App Store!',
      'Com a chegada à loja oficial da Apple, motoristas que utilizam dispositivos iOS passam a contar com a mesma praticidade, estabilidade e recursos do sistema já disponíveis para Android na Google Play.',
      '### Onde baixar o App Coop63 Motorista no iPhone',
      'Você já pode instalar o aplicativo diretamente pelo link oficial na Apple App Store: https://apps.apple.com/br/app/coop63-motorista/id6846868547',
      'Também é possível acessar o botão Apple (iOS) e o QR Code exclusivo diretamente aqui no site, na página Para Motoristas.',
      '### Mais motoristas conectados, mais corridas e taxa zero',
      '• Acesso completo no iPhone (iOS) e Android: agora ninguém fica de fora por causa do aparelho;\n• Sem passe antecipado e sem taxa por corrida: na Coop63 você roda com mais rentabilidade e previsibilidade;\n• Cadastro simples e suporte local: atendimento presencial e online em Palmas para orientar cada novo cooperado;\n• Frota pronta para 2027: mais veículos conectados para atender à demanda crescente dos passageiros na cidade.',
      'Se você usa iPhone e estava esperando o lançamento para começar a rodar com a Coop63, baixe agora na App Store, finalize seu cadastro e venha construir uma mobilidade mais justa no Tocantins!'
    ],
    date: '26 de dezembro de 2026',
    isoDate: '2026-12-26',
    readTime: '2 min de leitura'
  },
  {
    id: 21,
    slug: 'primeira-quinzena-dezembro-1136-corridas-expectativa-2027-coop63',
    image: coop63FutureRoadImg,
    status: 'Publicado',
    category: 'Motoristas',
    categories: ['Motoristas'],
    title: 'Coop63 supera 1.136 corridas na primeira quinzena de dezembro e projeta 2027 de carro rodando em Palmas',
    summary: 'Com mais de 2 mil chamadas e 1.136 corridas finalizadas apenas nos primeiros 15 dias de dezembro, a Coop63 mostra força em Palmas e consolida a expectativa de um 2027 de carro rodando para os motoristas cooperados.',
    content: [
      'Primeira quinzena de dezembro já foi e a Coop63 está como?',
      'A Coop63 começou dezembro com tudo e parece que os palmenses estão gostando da novidade: só na primeira quinzena de dezembro já foram finalizadas 1.136 corridas, com mais de 2 mil chamadas registradas na plataforma!',
      '### Expectativa para 2027 é de carro rodando',
      'Os números da primeira metade do mês confirmam que o modelo cooperativo ganhou força real nas ruas de Palmas — unindo passageiros que valorizam atendimento próximo e tarifa justa a motoristas que buscam mais autonomia e rentabilidade.',
      'Com o ritmo acelerado de chamadas e a confiança crescente da população, a expectativa para 2027 é de carro rodando, ampliando ainda mais as oportunidades, a presença na cidade e os ganhos de quem constrói a cooperativa no dia a dia.',
      '### Por que dirigir com a Coop63 rumo a 2027?',
      '• Demanda real e crescente: mais de 2 mil chamadas e 1.136 corridas finalizadas logo na primeira quinzena de dezembro;\n• Mais retorno para quem dirige: modelo cooperado pensado para valorizar o trabalho do motorista;\n• Economia local fortalecida: o que é gerado em Palmas circula e reinveste na própria comunidade;\n• Visão de futuro: planejamento focado em crescimento sustentável e carro rodando o ano todo em 2027.',
      'Quem já está na pista sente a diferença na prática — e para quem quer começar o próximo ano acelerando com mais respeito e parceria, o caminho está aberto. Coop63: juntos em direção ao futuro!'
    ],
    date: '16 de dezembro de 2026',
    isoDate: '2026-12-16',
    readTime: '2 min de leitura'
  },
  {
    id: 20,
    slug: 'assembleia-geral-ordinaria-cooperg7-integracao-cooperativas-turismo-coop63',
    image: '/assets/aistudio/Jullian_4c274532.jpeg',
    status: 'Publicado',
    category: 'Coop63',
    categories: ['Coop63'],
    title: 'COOP63 propõe integração entre cooperativas para fortalecer o turismo regional',
    summary: 'Realizada em 14 de dezembro de 2026 no Sebrae (em frente à Havan), a assembleia contou com a presença do presidente da Coop63, Jullian, reforçando a integração cooperativa e o suporte ao turista na região.',
    content: [
      'A ASSEMBLEIA GERAL ORDINÁRIA – COOPERG7',
      'No dia 14 de dezembro de 2026, foi realizada a Assembleia Geral Ordinária da COOPERG7, ocasião em que foi apresentado o projeto da COOP63 aos cooperados. O encontro também foi uma oportunidade para alinhar objetivos estratégicos, fortalecer o diálogo institucional e promover a atuação conjunta entre as cooperativas.',
      '📅 Data: 14 de dezembro de 2026 (segunda-feira)\n⏰ Horário: Das 14h às 18h\n📍 Local: Sebrae, em frente à Havan (https://www.google.com/maps/search/?api=1&query=Sebrae+Palmas+TO)',
      '### Integração das cooperativas e suporte ao turismo',
      'Durante o encontro, Jullian, presidente da Coop63, destacou a ideia de integrar as cooperativas, criando um ecossistema de apoio e suporte ao turista que precisa se deslocar pela cidade e conhecer as atrações da natureza da região.',
      '### Assuntos coletivos e planejamento para o futuro',
      'Foram discutidos também assuntos de interesse coletivo e o planejamento para o futuro de nossas cooperativas, consolidando parcerias e caminhos para ampliar oportunidades.',
      'Assim como na Coop63, a participação de cada cooperado é fundamental para o fortalecimento e o crescimento contínuo da nossa cooperativa.',
      '### Demais fotos e registros',
      'IMAGE:/assets/aistudio/DuasCooperativas_9dc4cbaf.jpeg | Representantes da Coop63 e da COOPERG7 reunidos durante a Assembleia Geral Ordinária no Sebrae',
      'COOP63 — Mobilidade que conecta, cooperativismo que fortalece!'
    ],
    date: '14 de dezembro de 2026',
    isoDate: '2026-12-14',
    readTime: '2 min de leitura'
  },
  {
    id: 19,
    slug: 'parceria-fragata-lavajato-ducha-aspiracao-40-reais-cooperados-coop63',
    image: fragataAchievementImg,
    status: 'Publicado',
    category: 'Motoristas',
    categories: ['Motoristas', 'Coop63'],
    title: 'Nova conquista para os cooperados: parceria com o Grupo Fragata Lavajato garante ducha + aspiração por R$ 40,00',
    summary: 'Parceria fechada com o Fragata (Assaí 402 Sul) oferece ducha básica + aspiração por R$ 40,00 de terça a sexta-feira, exclusivo para cooperados da COOP63 e por tempo indeterminado.',
    content: [
      'MAIS UMA CONQUISTA PARA QUEM RODA COM A COOP63! 🚘✨',
      'Tem novidade boa chegando para valorizar ainda mais o dia a dia dos nossos motoristas cooperados em Palmas. A COOP63 acaba de fechar uma parceria exclusiva com o nosso parceiro Grupo Fragata Lavajato, trazendo economia real nos cuidados com o seu veículo.',
      'Sabemos que manter o carro sempre limpo e apresentável faz toda a diferença na avaliação dos passageiros e no seu bem-estar durante a jornada de trabalho. Agora, essa rotina ficou mais leve no bolso!',
      '### Condições exclusivas da parceria',
      '• Serviço: Ducha básica + aspiração interna por apenas R$ 40,00;\n• Dias válidos: De terça a sexta-feira;\n• Horário de funcionamento do Lava Jato Fragata: Das 8h às 17h30;\n• Público: Benefício exclusivo para motoristas cooperados da COOP63;\n• Vigência: Por tempo indeterminado.',
      '### Conheça nosso parceiro',
      'PARTNER:3',
      '### Onde utilizar — Fragata Assaí 402 Sul',
      'O benefício já está disponível na unidade Fragata Lavajato localizada junto ao Assaí Atacadista da Quadra 402 Sul, em Palmas – TO, com funcionamento das 8h às 17h30. Confira no mapa abaixo como chegar:',
      'MAP:Fragata Lavajato — Unidade Assaí 402 Sul | Quadra 402 Sul (ACSU-SE 40), próximo ao Assaí Atacadista, Plano Diretor Sul — Palmas, TO | https://www.google.com/maps/search/?api=1&query=Fragata+Lavajato+Assai+402+Sul+Palmas+TO | Assaí Atacadista 402 Sul Palmas TO',
      'COOP63 — Mobilidade que conecta, parcerias que valorizam!'
    ],
    date: '10 de dezembro de 2026',
    isoDate: '2026-12-10',
    readTime: '2 min de leitura'
  },
  {
    id: 18,
    slug: 'motorista-voce-ja-parou-para-pensar-no-ciclo-do-passe',
    image: driverCycleImg,
    status: 'Publicado',
    category: 'Motoristas',
    categories: ['Motoristas'],
    title: 'Motorista, você já parou para pensar no ciclo em que está preso?',
    summary: 'Precisamos conversar com sinceridade sobre a prática do passe, o ciclo de subsídios e por que precisamos trocar a lógica da sobrevivência pela sustentabilidade.',
    content: [
      '🚨 MOTORISTA, VOCÊ JÁ PAROU PARA PENSAR NO CICLO EM QUE ESTÁ PRESO?',
      'Precisamos conversar com muita sinceridade sobre a prática do PASSE.',
      'O passe pode até parecer uma vantagem imediata, mas precisamos olhar para o que acontece por trás dessa prática.',
      'O dinheiro arrecadado com o passe acaba sendo utilizado para subsidiar corridas oferecidas aos passageiros por valores extremamente baixos, muitas vezes inferiores a R$ 1,00 por quilômetro rodado.',
      'E aqui está o problema: cria-se um ciclo vicioso que parece não ter fim.',
      'Mas quem está pagando essa conta, no final das contas? O próprio sistema de trabalho do motorista.',
      'Mesmo que a COOP63 reduza sua taxa administrativa a ZERO, ainda assim não conseguiríamos chegar perto de determinados preços praticados pela Uber e pela 99 quando essas plataformas utilizam estratégias próprias de descontos e subsídios.',
      'Isso demonstra que não podemos construir nossa competitividade exclusivamente em cima de preços artificialmente baixos.',
      'PRECISAMOS SAIR DA LÓGICA DA SOBREVIVÊNCIA E ENTRAR NA LÓGICA DA SUSTENTABILIDADE.',
      'Pense no seguinte: são R$ 46,00 por dia que poderiam estar permanecendo no seu bolso.',
      'Em vez de entregar esse dinheiro para alimentar um ciclo de descontos, você poderia utilizá-lo para:\n• Pagar as despesas da sua casa;\n• Contratar ou manter um seguro para o veículo;\n• Fazer a manutenção preventiva;\n• Construir uma reserva financeira;\n• Pagar parcelas e reduzir suas dívidas;\n• Ter tranquilidade para enfrentar um imprevisto.',
      'Faça uma reflexão: se amanhã você sofrer um acidente, tiver um problema mecânico ou precisar trocar um pneu, terá dinheiro reservado? Se ficar três ou cinco dias sem trabalhar, conseguirá manter as despesas da sua família?',
      'O carro é o seu instrumento de trabalho. Se você não consegue preservar o seu veículo, não consegue preservar a sua fonte de renda.',
      'Não adianta trabalhar muito, fazer dezenas de corridas e movimentar dinheiro todos os dias se, no final do mês, você não consegue formar uma reserva, quitar suas obrigações ou cuidar do seu patrimônio.',
      'A COOP63 acredita que o motorista precisa ganhar dinheiro, e não apenas movimentar dinheiro.',
      'Nosso objetivo não pode ser oferecer a corrida mais barata da cidade a qualquer custo. Nosso objetivo precisa ser oferecer um serviço competitivo, com preço justo para o passageiro e remuneração digna para quem dirige.',
      'Motorista, não confunda faturamento com lucro. Não confunda quantidade de corridas com prosperidade. E não confunda desconto para o passageiro com vantagem para quem trabalha.',
      'O dinheiro que fica no seu bolso também é parte do sucesso da cooperativa.',
      'Precisamos romper esse ciclo. Precisamos valorizar nosso trabalho, nosso veículo e, principalmente, nossa família.',
      'COOP63 — Mobilidade que conecta, trabalho que valoriza!'
    ],
    date: '8 de dezembro de 2026',
    isoDate: '2026-12-08',
    readTime: '4 min de leitura'
  },
  {
    id: 17,
    slug: 'coop63-oferece-solucao-mobilidade-corporativa-empresas-instituicoes-palmas',
    image: corporateHeroImg,
    status: 'Publicado',
    category: 'Comunicado',
    categories: ['Comunicado', 'Coop63'],
    title: 'COOP63 oferece solução de mobilidade corporativa para empresas e instituições em Palmas',
    summary: 'Gestão de deslocamentos, praticidade e valorização de uma solução local de mobilidade urbana para empresas, órgãos públicos e instituições em Palmas.',
    content: [
      'Gestão de deslocamentos, praticidade e valorização de uma solução local de mobilidade urbana.',
      'Empresas e instituições que precisam organizar o transporte de colaboradores, clientes, fornecedores e visitantes agora podem contar com uma alternativa local: a COOP63 – Cooperativa de Mobilidade Urbana.',
      'A cooperativa oferece soluções de transporte corporativo por meio de sua plataforma digital, permitindo que organizações utilizem o serviço de transporte por aplicativo para atender às suas demandas de deslocamento, com mais praticidade, organização e eficiência.',
      'A proposta é facilitar a gestão da mobilidade institucional, possibilitando a contratação de corridas para compromissos profissionais, reuniões, visitas técnicas, deslocamentos administrativos, participação em eventos, treinamentos e outras atividades relacionadas ao funcionamento da organização.',
      '### Mobilidade corporativa com identidade local',
      'Por meio da COOP63, empresas e instituições podem contar com uma rede local de motoristas cooperados, fortalecendo a economia de Palmas e contribuindo para o desenvolvimento do cooperativismo.',
      'A solução busca atender tanto às necessidades recorrentes de transporte quanto às demandas eventuais, oferecendo uma alternativa para organizações que desejam simplificar seus deslocamentos e contar com um serviço de mobilidade estruturado por uma cooperativa local.',
      '### Uma solução para diferentes necessidades',
      'O serviço pode ser utilizado por:\n• Empresas privadas e estabelecimentos comerciais;\n• Órgãos públicos e entidades da administração pública;\n• Instituições de ensino;\n• Clínicas, hospitais e estabelecimentos de saúde;\n• Associações, sindicatos e entidades representativas;\n• Organizadores de eventos, congressos e treinamentos.',
      'A COOP63 está aberta ao diálogo com organizações interessadas em estabelecer parcerias e desenvolver soluções de mobilidade adequadas às suas necessidades.',
      '### Fortalecendo a mobilidade e a economia local',
      'Fundada em 3 de agosto de 2026, em Palmas, a COOP63 nasceu com o propósito de promover um modelo de mobilidade urbana baseado no cooperativismo, na participação dos motoristas e na valorização dos serviços locais.',
      'Ao contratar os serviços da cooperativa, a organização também contribui para o fortalecimento do empreendedorismo cooperativo e da economia regional.',
      'COOP63 – Mobilidade que conecta.',
      'Entre em contato e conheça nossas soluções de mobilidade corporativa.\n\nCOOP63 – Cooperativa de Mobilidade Urbana\nPalmas – Tocantins\nInstagram: @coop63.oficial\nSite: https://coop63.coop.br/contato'
    ],
    date: '3 de dezembro de 2026',
    isoDate: '2026-12-03',
    readTime: '3 min de leitura'
  },
  {
    id: 16,
    slug: 'cartao-fidelidade-coop63-cada-10-corridas-ganhe-10-reais-credito',
    image: '/assets/aistudio/Cartao_11973902.jpeg',
    status: 'Publicado',
    category: 'Comunicado',
    categories: ['Passageiros', 'Comunicado'],
    title: 'Cartão Fidelidade COOP63: a cada 10 corridas, ganhe R$ 10,00 em crédito!',
    summary: 'É simples: use o app COOP63, complete 10 corridas e receba R$ 10,00 de crédito na sua conta para viajar ainda mais pagando menos.',
    content: [
      'CARTÃO FIDELIDADE COOP63 — A CADA 10 CORRIDAS, GANHE R$ 10,00 EM CRÉDITO! 🚘💚',
      'Agora ficou ainda mais vantajoso se deslocar pela cidade com a COOP63. Chegou o Cartão Fidelidade COOP63, pensado para recompensar quem escolhe o nosso aplicativo no dia a dia.',
      'É simples: use o app COOP63, complete 10 corridas e receba R$ 10,00 de crédito na sua conta.',
      '### Como aproveitar',
      '• Baixe ou abra o aplicativo COOP63 Passageiro;\n• Solicite suas viagens normalmente com segurança, conforto e preço justo;\n• A cada 10 corridas concluídas, ganhe R$ 10,00 em crédito direto na sua conta para usar nas próximas viagens!',
      'Chame seus amigos e familiares, compartilhe essa novidade e aproveite todos os benefícios de rodar com a nossa cooperativa.',
      'COOP63 — Mobilidade que conecta.'
    ],
    date: '30 de novembro de 2026',
    isoDate: '2026-11-30',
    readTime: '2 min de leitura'
  },
  {
    id: 15,
    slug: 'visita-institucional-da-ocb-sede-coop63',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.17.47__1__4bb5f274.jpeg',
    status: 'Publicado',
    category: 'Comunicado',
    categories: ['Coop63', 'Comunicado'],
    title: 'Visita Institucional da OCB reforça apoio e integração com a COOP63',
    summary: 'Recebemos em nossa sede a visita institucional da Organização das Cooperativas Brasileiras (OCB), entidade à qual a COOP63 é filiada, em um importante momento de diálogo e fortalecimento do cooperativismo.',
    content: [
      'VISITA INSTITUCIONAL DA OCB!',
      'Recebemos, em nossa sede, a visita institucional da Organização das Cooperativas Brasileiras (OCB), entidade à qual a COOP63 é filiada, em um importante momento de diálogo, aproximação e fortalecimento dos laços que sustentam o movimento cooperativista.',
      'A visita reafirma, sobretudo, o apoio institucional da OCB ao nosso projeto, fortalecendo nossa caminhada e demonstrando a importância do acompanhamento, da orientação e da integração com o sistema cooperativista.',
      'IMAGE:/assets/aistudio/WhatsApp_Image_2026-11-26_at_11.17.47_e5839f74.jpeg | Reunião institucional na sede da COOP63 durante a visita da Organização das Cooperativas Brasileiras (OCB)',
      'Acreditamos que os caminhos que estamos trilhando estão alinhados com o futuro do cooperativismo: um modelo em que as pessoas são protagonistas, o desenvolvimento econômico gera benefícios coletivos e os resultados contribuem diretamente para a transformação social.',
      'A COOP63 nasceu com o propósito de construir uma nova realidade para a mobilidade urbana, valorizando o trabalho, fortalecendo a economia local e promovendo prosperidade compartilhada.',
      'Agradecemos à OCB pela presença, confiança e apoio institucional. Seguimos juntos, com a convicção de que cooperar é construir um futuro em que todos têm a oportunidade de crescer.',
      'COOP63 – Mobilidade que conecta. Prosperidade que transforma!'
    ],
    date: '26 de novembro de 2026',
    isoDate: '2026-11-26',
    readTime: '3 min de leitura'
  },
  {
    id: 14,
    slug: 'janeirao-2027-coop63-sem-passe-taxa-zero-km-mais-bem-pago',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-24_at_10.44.41_40e5c99b.jpeg',
    status: 'Publicado',
    category: 'Comunicado',
    categories: ['Comunicado', 'Motoristas'],
    title: 'Janeirão 2027 COOP63: em mês de férias e recesso, faz sentido pagar para rodar?',
    summary: 'Com férias escolares e universitárias, recesso de órgãos públicos e redução da demanda de corridas, a COOP63 garante Sem Passe, Taxa Zero (0%) e KM mais bem pago para o dinheiro da mobilidade ficar em Palmas.',
    content: [
      'JANEIRÃO 2027 — COOP63: UM MÊS DE ALÍVIO PARA O MOTORISTA E MAIS DINHEIRO CIRCULANDO EM PALMAS 🚘💚',
      'Todo motorista de aplicativo conhece bem a realidade de janeiro em Palmas e no Tocantins. Chegam as férias escolares e universitárias, acontece o recesso de alguns poderes, órgãos e entidades do governo e, naturalmente, ocorre a redução da demanda de corridas pela cidade.',
      'Diante disso, vale parar e fazer uma pergunta direta que todo condutor já pensou no volante: faz sentido pagar para rodar nesse cenário?',
      'Quando o movimento cai, ter que pagar passe antecipado ou perder parte do ganho em taxas pesadas significa tirar dinheiro do próprio bolso antes mesmo de saber quantas corridas o dia vai render. Não é justo trabalhar dobrado apenas para cobrir cobranças fixas enquanto a cidade está em ritmo de férias.',
      '### A resposta da COOP63: em janeiro, não pague para trabalhar',
      'Pensando exatamente em quem está todos os dias nas ruas, a COOP63 apresenta o Janeirão 2027 — um mês de alívio real para o motorista cooperado e de fortalecimento da economia palmense:',
      '• Sem Passe: você não precisa desembolsar valores antecipados ou pagar assinatura para poder aceitar corridas.\n• Taxa Zero (0%): 0% de comissão — você não divide o seu esforço em momentos de menor movimento.\n• KM Mais Bem Pago: valorização justa pelo quilômetro rodado para proteger a rentabilidade do motorista.',
      '### Mais renda para você e mais recursos na economia local',
      'Na COOP63, a conta fecha a favor de quem dirige e da nossa própria cidade. O dinheiro da mobilidade fica em Palmas, valorizando nossa cidade, girando no comércio local e gerando mais renda para você e sua família.',
      'Se o cenário é de menos corridas por causa das férias e do recesso, a escolha mais inteligente é rodar onde você não paga para trabalhar.',
      'EM JANEIRO, NÃO PAGUE PARA TRABALHAR. RODE COM A COOP63.',
      'COOP63 | Mobilidade que conecta. Economia que fica.'
    ],
    date: '24 de novembro de 2026',
    isoDate: '2026-11-24',
    readTime: '3 min de leitura'
  },
  {
    id: 13,
    slug: 'agradecimento-aos-cooperados-coop63-759-corridas-30-dias',
    image: newsAppImg,
    status: 'Publicado',
    category: 'Comunicado',
    categories: ['Comunicado', 'Motoristas', 'Coop63'],
    title: 'Agradecimento aos Cooperados – COOP63: 759 corridas finalizadas nos primeiros 30 dias',
    summary: 'Entre os dias 21 de outubro e 21 de novembro, completamos nossos primeiros 30 dias de operação alcançando a marca de 759 corridas finalizadas.',
    content: [
      'AGRADECIMENTO AOS COOPERADOS – COOP63 🤝🚀',
      'Hoje temos um motivo especial para agradecer a cada um de vocês que acredita no propósito da COOP63.',
      'Entre os dias 21 de outubro e 21 de novembro, completamos nossos primeiros 30 dias de operação, alcançando a marca de 759 corridas finalizadas.',
      'Esse número representa muito mais do que corridas. Representa trabalho, confiança, persistência, união e a coragem de construir um projeto diferente, pensado para valorizar os motoristas e fortalecer o cooperativismo.',
      'Cada corrida finalizada é uma pequena conquista que contribui para o crescimento da nossa cooperativa. Sabemos que ainda temos muito a melhorar, muitos desafios a superar e um longo caminho pela frente, mas cada passo dado até aqui demonstra que estamos construindo algo real.',
      'Agradecemos a cada cooperado que acreditou, que colocou o aplicativo para rodar, que atendeu nossos passageiros e que, mesmo diante das dificuldades, continua fazendo parte desse projeto.',
      '759 corridas finalizadas em 30 dias. Esse é apenas o começo!',
      'Que possamos continuar crescendo, fortalecendo nossa união e transformando o esforço individual em conquistas coletivas.',
      'O sucesso da COOP63 depende de cada um de nós. Quanto mais unidos estivermos, mais longe chegaremos.',
      'Obrigado por fazer parte dessa história!',
      '🚘 COOP63 — Mobilidade que conecta. 💚'
    ],
    date: '22 de novembro de 2026',
    isoDate: '2026-11-22',
    readTime: '3 min de leitura'
  },
  {
    id: 12,
    slug: 'promocao-10-reais-credito-coop63-mais-2000-passageiros-cadastrados',
    image: '/assets/aistudio/promocao10_a0a1ff38.jpeg',
    status: 'Publicado',
    category: 'Coop63',
    categories: ['Passageiros', 'Motoristas', 'Coop63'],
    title: 'Promoção de R$ 10,00 em crédito é finalizada com sucesso e supera 2.000 passageiros cadastrados',
    summary: 'Realizada entre 31 de outubro e 15 de novembro de 2026, a campanha promocional da Coop63 atingiu a marca de mais de 2.000 passageiros cadastrados, fortalecendo corridas para motoristas e economia para usuários.',
    content: [
      'A Coop63 celebra o encerramento com sucesso da Promoção de R$ 10,00 em crédito, ação especial que teve início em 31 de outubro de 2026 e foi finalizada em 15 de novembro de 2026. Ao longo do período da campanha, a plataforma superou a expressiva marca de mais de 2.000+ passageiros cadastrados.',
      'Desenvolvida para aproximar ainda mais a comunidade do modelo cooperativo de mobilidade urbana, a iniciativa trouxe vantagens diretas tanto para quem utiliza o aplicativo para se deslocar quanto para quem dirige todos os dias pela cooperativa.',
      '### Cronograma da Campanha',
      'TIMELINE:\n31 de outubro de 2026 — Início da Promoção | Lançamento oficial da campanha promocional de R$ 10,00 em crédito para novos passageiros no aplicativo da Coop63.\n15 de novembro de 2026 — Finalização com Sucesso | Encerramento oficial da ação superando a marca de mais de 2.000+ passageiros cadastrados na plataforma.',
      '### Impacto para Passageiros, Motoristas e para a Coop63',
      '• Para os Passageiros: a promoção garantiu R$ 10,00 em crédito para experimentar o aplicativo Coop63, conhecendo na prática um atendimento próximo, veículos vistoriados e preços justos e transparentes em cada corrida.\n• Para os Motoristas Cooperados: a chegada de mais de dois mil novos cadastros amplia diretamente o fluxo de solicitações de viagens na cidade, gerando mais oportunidades de faturamento para quem roda com a cooperativa.\n• Para a Coop63: o resultado confirma a confiança da população no cooperativismo tocantinense, mantendo os recursos circulando localmente e consolidando uma alternativa humana e sustentável no transporte por aplicativo.',
      '### Agradecimento Oficial',
      'A Coop63 agradece a todos os passageiros e motoristas cooperados que participaram, compartilharam a campanha e confiaram em nosso trabalho entre os dias 31 de outubro e 15 de novembro. Seguimos trabalhando juntos por uma mobilidade cada vez mais justa e conectada!',
      'COOP63 – Mobilidade que conecta!'
    ],
    date: '19 de novembro de 2026',
    isoDate: '2026-11-19',
    readTime: '3 min de leitura'
  },
  {
    id: 11,
    slug: 'stj-suspende-liminar-trabalhista-passe-motoristas-uber',
    image: stjDriverImg,
    status: 'Publicado',
    category: 'Motoristas',
    title: 'STJ suspende liminar trabalhista e libera provisoriamente o “Passe para Motoristas” da Uber',
    summary: 'Decisão do ministro Raul Araújo divulgada em 17 de novembro permite a retomada imediata das cobranças da assinatura enquanto o tribunal define se o caso cabe à Justiça Comum ou à Trabalhista.',
    content: [
      'O Superior Tribunal de Justiça (STJ) suspendeu provisoriamente a liminar da Justiça do Trabalho que proibia a cobrança do programa “Passe para Motoristas” da Uber em todo o Brasil. A decisão, assinada pelo ministro Raul Araújo e divulgada nesta terça-feira (17 de novembro de 2026), permite que a plataforma retome imediatamente as adesões, renovações e cobranças da assinatura semanal enquanto o tribunal decide qual ramo do Judiciário tem competência para julgar o caso.',
      'NOTA: Embora a mídia e o setor frequentemente associem as duas gigantes no debate regulatório, a ação civil pública atual do Ministério Público do Trabalho e a decisão específica de hoje do STJ tratam exclusivamente do programa “Passe para Motoristas” da Uber (e não da 99).',
      '### Clipping de Notícias — Decisão do STJ (17/11/2026)',
      'CLIPPING:\nG1 | STJ suspende decisão que impedia cobrança de taxa da Uber para motoristas em todo o país | Destaca a reviravolta jurídica: o ministro Raul Araújo atendeu ao pedido de conflito de competência movido pela Uber, derrubando a liminar da 9ª Vara do Trabalho de Salvador.\nSpaceMoney | STJ suspende liminar trabalhista e libera provisoriamente o Passe para Motoristas da Uber | Ressalta o argumento jurídico usado pelo ministro: precedentes da Segunda Seção do STJ indicam que disputas entre apps e motoristas sem pedido de vínculo empregatício cabem à Justiça Comum, e não à Trabalhista.\nBPMoney | STJ suspende bloqueio do Passe para Motoristas da Uber | Explica o funcionamento do modelo de assinatura (pagamento fixo antecipado em troca de 0% de taxa variável por corrida) e o argumento do MPT de que o modelo transfere o risco econômico do negócio ao condutor.\nSou de Palmas | STJ suspende proibição de taxa semanal da Uber e permite retomada de cobranças a motoristas em todo o Brasil | Detalha os próximos passos processuais: o STJ deu prazo de 10 dias para manifestação das partes e posterior parecer do Ministério Público Federal antes de definir o juízo definitivo.',
      '### Contexto e Linha do Tempo do Caso',
      'TIMELINE:\n25 de maio de 2026 — Lançamento | A Uber inicia os testes do Passe para Motoristas (nos formatos por tempo ou por limite de ganhos), substituindo a comissão percentual por corrida por uma taxa fixa pré-paga, chegando a 42 cidades e ultrapassando R$ 1.000 mensais para motoristas de tempo integral.\nAgosto de 2026 — Ação do MPT | O Ministério Público do Trabalho na Bahia ajuíza Ação Civil Pública pedindo o fim do programa, devolução dos valores cobrados e indenização de R$ 321 milhões por danos morais coletivos.\n11 de novembro de 2026 — Bloqueio Trabalhista | O juiz Luciano Dorea Martinez Carreiro, da 9ª Vara do Trabalho de Salvador, concede liminar suspendendo o programa em âmbito nacional sob pena de multa diária de até R$ 300 mil.\n17 de novembro de 2026 — Reviravolta no STJ | Ao analisar o conflito de competência suscitado pela Uber, o ministro Raul Araújo suspende a liminar trabalhista por risco de decisões conflitantes entre esferas judiciais, ressaltando que o mérito sobre a legalidade da taxa ainda não foi julgado.',
      '### Posição da COOP63: aqui não existe passe',
      'Diante das idas e vindas judiciais envolvendo a cobrança de assinaturas antecipadas nas plataformas tradicionais, a COOP63 reforça a segurança e a previsibilidade do modelo cooperativista adotado em Palmas desde a sua fundação: na cooperativa não existe passe.',
      'Na COOP63, o motorista cooperado não precisa desembolsar valores fixos antecipados nem assumir o risco de pagar para trabalhar sem garantia de retorno. Nossa taxa é zero para os motoristas.',
      'Além disso, o cooperado é sócio da cooperativa, possui voz e voto nas assembleias gerais e participa diretamente das decisões sobre regras e tarifas, enquanto os recursos que permanecem na cooperativa circulam localmente em Palmas e no Tocantins.',
      'FONTES DA MATÉRIA:\nClipping jornalístico da decisão monocrática proferida pelo ministro Raul Araújo no Superior Tribunal de Justiça (STJ) em 17 de novembro de 2026, em conflito de competência referente à Ação Civil Pública do MPT na Bahia.\n\nVeículos consultados (17 nov. 2026):\n• G1: "STJ suspende decisão que impedia cobrança de taxa da Uber para motoristas em todo o país".\n• SpaceMoney: "STJ suspende liminar trabalhista e libera provisoriamente o Passe para Motoristas da Uber".\n• BPMoney: "STJ suspende bloqueio do Passe para Motoristas da Uber".\n• Sou de Palmas: "STJ suspende proibição de taxa semanal da Uber e permite retomada de cobranças a motoristas em todo o Brasil".'
    ],
    date: '17 de novembro de 2026',
    isoDate: '2026-11-17',
    readTime: '4 min de leitura'
  },
  {
    id: 10,
    slug: 'diretrizes-corridas-supermercado-aplicativo-coop63',
    image: supermarketImg,
    status: 'Publicado',
    category: 'Comunicado',
    title: 'Comunicado Oficial: Diretrizes para Corridas de Supermercado no Aplicativo',
    summary: 'Informações importantes para cooperados sobre a opção "Supermercado" nas configurações do aplicativo Coop63. Saiba quando ativar e como funciona o atendimento.',
    content: [
      'Prezados cooperados,',
      'Informamos que o botão "Supermercado", disponível nas configurações do aplicativo Coop63, deve ser marcado somente pelos motoristas que não possuem restrições ou objeções em realizar corridas que envolvam supermercados, atacarejos e centros de compras.',
      'Atenção importante: a ativação dessa opção não garante tarifas ou valores maiores para esse tipo de corrida. O valor do trajeto segue as diretrizes habituais do app.',
      'Portanto, orientamos a todos:',
      '• Marque a opção: se você aceita e tem disponibilidade para realizar corridas de supermercado;\n• Deixe desmarcada: se não deseja receber esse tipo de solicitação na sua rotina.',
      'IMAGE:/assets/aistudio/PreferenciaCorrida_ee1c318a.webp | Tela de Preferências de corrida no app Coop63 com o botão Supermercado',
      'Pedimos a todos que configurem essa opção de acordo com sua disponibilidade e preferência, evitando recusas desnecessárias e contribuindo para uma melhor experiência dos passageiros e cooperados.',
      'A colaboração e a organização de cada um fortalecem a qualidade do nosso serviço para toda a comunidade de Palmas!',
      'COOP63 – Mobilidade que conecta!'
    ],
    date: '11 de novembro de 2026',
    isoDate: '2026-11-11',
    readTime: '2 min de leitura'
  },
  {
    id: 9,
    slug: 'justica-trabalho-suspende-passe-motoristas-uber',
    image: driverInCarImg,
    status: 'Publicado',
    category: 'Motoristas',
    title: 'Justiça do Trabalho suspende “Passe para Motoristas” da Uber em todo o país',
    summary: 'Liminar atende a pedido do Ministério Público do Trabalho e proíbe a cobrança antecipada para que motoristas aceitem corridas. Entenda a decisão e o modelo da COOP63, em que não existe passe.',
    content: [
      'A Justiça do Trabalho determinou a suspensão, em todo o Brasil, do programa “Passe para Motoristas”, da Uber. A liminar foi assinada em 9 de novembro de 2026 pelo juiz Luciano Dorea Martinez Carreiro, titular da 9ª Vara do Trabalho de Salvador (BA), em ação civil pública movida pelo Ministério Público do Trabalho (MPT) (processo nº 0000773-47.2026.5.05.0009).',
      'A empresa tem 48 horas, contadas da intimação pessoal, para cumprir três obrigações: suspender o programa para motoristas e motociclistas, nas modalidades por tempo e por ganhos; deixar de exigir taxa de assinatura, taxa de acesso ou qualquer valor equivalente como condição para aceitar corridas, seja qual for o nome da cobrança; e retirar de seus canais a publicidade que associa o passe à “previsibilidade de ganhos”. Cada obrigação descumprida sujeita a Uber a multa diária de R$ 100 mil.',
      '### Como funcionava o passe',
      'Lançado em 25 de maio de 2026, o programa substituía a taxa cobrada sobre cada viagem por um valor fixo, pago antecipadamente pelo motorista que aderisse. Havia duas modalidades: o passe por tempo, válido por 24 ou 72 horas, e o passe por ganhos, válido até o motorista atingir uma faixa de faturamento. Durante a vigência, a taxa de serviço por corrida era zero. Segundo a Uber, o modelo estava em fase de testes; em setembro, a empresa informou à Justiça que ele funcionava para carros em 29 cidades e também na categoria Moto.',
      '### O que alega o MPT',
      'Na ação, ajuizada em agosto, o MPT sustenta que o programa inverte a lógica do risco do negócio: o motorista paga antes para ter acesso às corridas, sem garantia de volume mínimo de viagens — o que os próprios termos da Uber reconhecem. Para o procurador Ilan Fonseca, do MPT, a cobrança viola a legislação brasileira e a Convenção 181 da Organização Internacional do Trabalho (OIT), que proíbe agências privadas de emprego de cobrar tarifas dos trabalhadores.',
      'O MPT também pede a devolução dos valores pagos pelos motoristas, indenização de R$ 321 milhões por dano moral coletivo e acesso ao código-fonte do algoritmo da plataforma. Esses pedidos ainda serão julgados.',
      '### E quem já comprou o passe?',
      'Pela decisão, quem tinha passe ativo e integralmente pago mantém a taxa zero até o fim do período ou da faixa de ganhos contratada, sem renovação. Nos casos de pagamento parcial ou débito registrado, a Uber não pode fazer novas cobranças ligadas ao programa. Nas demais situações, a empresa pode voltar a cobrar por viagem. A audiência para receber a defesa e instruir o processo está marcada para 27 de novembro, em Salvador.',
      '### O que diz a Uber',
      'Em nota, a Uber informou que analisa a liminar e avalia as medidas judiciais cabíveis para contestá-la. A empresa afirma que o passe é uma alternativa comercial em teste e que modelos de assinatura são usados há anos por outros aplicativos do setor. Por isso, vê na decisão “insegurança jurídica e desequilíbrio concorrencial”.',
      '### Posição da COOP63: aqui não existe passe',
      'Para a COOP63, cooperativa de transporte por aplicativo de Palmas, a decisão reforça uma escolha feita desde a fundação: na cooperativa não há passe. O cooperado não adianta nenhum valor para poder trabalhar. Ele roda sem taxa sobre cada corrida realizada.',
      'O motorista também não é apenas um cadastro em uma plataforma. Ele é sócio da cooperativa, vota nas assembleias e participa das decisões. Pela Lei nº 5.764/1971, as sobras líquidas do exercício, quando houver, retornam aos cooperados na proporção das operações de cada um, salvo decisão contrária da assembleia geral. E a parcela da receita que fica com a cooperativa permanece em Palmas.',
      'A COOP63 convida os motoristas de Palmas a conhecer de perto o modelo cooperativo. Central de Atendimento e WhatsApp: (63) 98498-4085 | Sede: Palmas - Tocantins.',
      'FONTES DA MATÉRIA:\nDecisão liminar proferida na Ação Civil Pública nº 0000773-47.2026.5.05.0009 pela 9ª Vara do Trabalho de Salvador (TRT-5).\n\nReferências e cobertura jornalística consultada (ABNT NBR 6023:2018):\n• BRASIL. Lei nº 5.764, de 16 de dezembro de 1971. Define a Política Nacional de Cooperativismo.\n• Metrópoles: "Justiça suspende nova cobrança de taxa para motoristas da Uber" (11 nov. 2026).\n• InfoMoney: "Justiça do Trabalho suspende \'Passe para Motoristas\' da Uber em todo país" (11 nov. 2026).\n• Portal O Dia: "Justiça suspende \'Passe para Motoristas\' da Uber em todo país" (11 nov. 2026).\n• Portal 98 FM Natal: "Justiça suspende cobrança de taxa para motoristas aceitarem corridas na Uber" (11 nov. 2026).\n• Canaltech: "Uber é processada por R$ 321 milhões por taxa cobrada de motoristas" (2026).\n• AutoPapo: "MPT processa Uber em R$ 321 milhões por motoristas terem que pagar para trabalhar" (28 ago. 2026).\n• O Povo: "Uber é processada no Brasil por taxa cobrada de motoristas, mas caso ainda depende da Justiça" (28 ago. 2026).\n• Mobile Time: "MPT processa Uber por taxa sobre corridas e pede indenização de R$ 321 milhões" (26 ago. 2026).'
    ],
    date: '11 de novembro de 2026',
    isoDate: '2026-11-11',
    readTime: '5 min de leitura'
  },
  {
    id: 8,
    slug: 'coop63-experience-quanto-passes-custam-motorista-dono',
    image: '/assets/aistudio/Presid_26eb7b3d.webp',
    status: 'Publicado',
    category: 'Coop63',
    title: 'No Coop63 Experience, presidente mostra quanto os passes custam e apresenta o modelo em que o motorista é dono',
    summary: 'Jullian Miranda colocou no telão a conta dos passes cobrados pelas plataformas e explicou por que, na Coop63, o motorista não paga taxa e recebe o melhor valor do km em Palmas.',
    content: [
      'Entrar na Coop63 é como escolher a pílula vermelha do filme Matrix: abrir os olhos para como o mercado de aplicativos realmente funciona. A analogia marcou o Coop63 Experience, realizado em 07/11/2026 no auditório da Defensoria Pública do Estado do Tocantins (DPE-TO), em Palmas, e resumiu a escolha que a cooperativa propõe aos motoristas de aplicativo.',
      'Há anos, os motoristas ouvem que são “seus próprios chefes”. Na prática, arcam sozinhos com combustível, manutenção, pneus e desvalorização do carro, e não controlam a taxa cobrada pela plataforma. Em recibos de 2026 reunidos pela cooperativa, a parte da plataforma variou de 22% a 35% do preço da viagem (COOP63, 2026). A jornada também é longa: segundo o IBGE, os motoristas de aplicativo trabalharam em média 45,9 horas por semana em 2025, 5,5 horas a mais que os demais motoristas (SÓ […], 2026; TRABALHADORES […], 2026).',
      '### A conta dos passes',
      'No palco, o presidente da Coop63, Jullian Gabriel Ferreira Miranda, mostrou no telão a conta que, segundo ele, todo motorista deveria fazer antes de ligar o carro. O alvo foram os passes por tempo, em que o motorista paga antes para poder rodar.',
      'Na Uber, o passe de 24 horas custava R$ 46,00 e o de 72 horas, R$ 124,00, segundo os preços vistos no aplicativo em Palmas, em 2 de novembro; os valores variam de cidade para cidade (COOP63, 2026). Quem compra um passe de 24 horas todos os dias gasta R$ 1.380,00 em 30 dias e R$ 16.790,00 em um ano. Mesmo combinando os passes de 3 dias, o gasto chega a R$ 1.240,00 por mês e R$ 15.096,00 por ano. Na 99, os pacotes custavam R$ 39,99 por dia e R$ 107,99 por três dias, em preço promocional.',
      '“Quase 17 mil reais por ano arrancados do sustento da sua família, do colégio dos seus filhos e da segurança do seu futuro”, disse Jullian, aplaudido pela plateia. “Na Coop63, a lógica é o oposto: não há cobrança de passes. Aqui, o motorista não é um número descartável em uma planilha estrangeira. No cooperativismo, ele deixa a condição de explorado para se tornar dono e sócio do próprio negócio.”',
      '### Taxa zero e o melhor valor do km em Palmas',
      'Na Coop63 não existe passe nem cobrança de taxa: o cooperado não paga nada por corrida concluída nem em dia parado, contando com o melhor valor por quilômetro rodado em Palmas. Em uma corrida de R$ 15,00, por exemplo, os R$ 15,00 ficam integralmente com o motorista (COOP63, 2026).',
      'A cooperativa também apresentou uma projeção. Se 600 motoristas comprassem dois passes de R$ 46,00 por dia, seriam R$ 55.200 por dia, R$ 1.656.000 por mês e R$ 20.148.000 por ano saindo de Palmas. É esse dinheiro que, segundo a Coop63, deixaria de sair da cidade se esses motoristas fossem cooperados. A conta parte de uma premissa da cooperativa, e não de um resultado já alcançado.',
      '### Dono do próprio negócio',
      'Para a Coop63, a escolha da “pílula vermelha” é um caminho de independência econômica para a categoria. Cada motorista é cooperado e tem voz e voto nas assembleias gerais, onde se aprovam regras como a tarifa. Havendo sobras no fim do exercício, elas são distribuídas aos cooperados conforme o Estatuto (BRASIL, 1971). E os recursos que ficam com a cooperativa circulam em Palmas e no Tocantins.',
      'O encontro contou também com a participação de Carlos Eduardo Matos, representante do Sistema OCB/TO. Ele apresentou a história das cooperativas no mundo e no Brasil e incentivou os motoristas à capacitação contínua, à união e à governança democrática.',
      'Para a Coop63, o recado ficou claro: o futuro da mobilidade em Palmas pode estar nas mãos de quem decidir ser dono do próprio trabalho.',
      'Contexto: em 9 de novembro de 2026, a Justiça do Trabalho suspendeu em todo o país, por liminar, o “Passe para Motoristas” da Uber, a pedido do Ministério Público do Trabalho. A Uber informou que avalia as medidas judiciais cabíveis (TEIXEIRA; SCHWINGEL, 2026).',
      'FONTES DA MATÉRIA:\nReferências e fontes consultadas (ABNT NBR 6023:2018):\n• BRASIL. Lei nº 5.764, de 16 de dezembro de 1971. Define a Política Nacional de Cooperativismo, institui o regime jurídico das sociedades cooperativas, e dá outras providências. Diário Oficial da União: seção 1, Brasília, DF, 16 dez. 1971.\n• COOP63 – COOPERATIVA DE MOBILIDADE. Seja dono do seu próprio trabalho: apresentação de adesão. Palmas: COOP63, nov. 2026. Apresentação em PowerPoint. Documento interno.\n• SÓ 1 em cada 5 motociclistas de aplicativo tem cobertura previdenciária. A Crítica, Manaus, 2026.\n• TEIXEIRA, Isadora; SCHWINGEL, Samara. Justiça suspende nova cobrança de taxa para motoristas da Uber. Metrópoles, Brasília, 11 nov. 2026. Coluna Grande Angular.\n• TRABALHADORES por app chegam a 2 milhões, mas dois terços não têm previdência. Movimento Econômico, 4 set. 2026.'
    ],
    date: '7 de novembro de 2026',
    isoDate: '2026-11-07',
    readTime: '5 min de leitura'
  },
  {
    id: 7,
    slug: 'coop63-experience-inovacao-forca-cooperativista',
    image: '/assets/aistudio/IMG_8576_1f8ca5f0.webp',
    status: 'Publicado',
    category: 'Coop63',
    title: 'Coop63 Experience: Inovação e Força Cooperativista',
    summary: 'O evento reuniu cooperados para debater o futuro da mobilidade, celebrar conquistas e fortalecer o cooperativismo.',
    content: [
      'O Coop63 Experience consagrou-se como um dos eventos mais marcantes da trajetória da nossa cooperativa. Em um ambiente de grande celebração e entusiasmo, reunimos motoristas cooperados, lideranças e parceiros em um auditório plenamente integrado pelo mesmo propósito.',
      'O grande destaque da programação foi a participação especial de Carlos Eduardo Matos, do Sistema OCB/TO. Em uma palestra dinâmica e enriquecedora, Carlos Eduardo resgatou a história e as origens do cooperativismo mundial e brasileiro, demonstrando como a união de pessoas transforma realidades econômicas e sociais.',
      'Com provocações construtivas e reflexões profundas, ele promoveu um intenso debate entre os presentes, instigando todos os cooperados à busca contínua pelo conhecimento, capacitação e aprofundamento nos princípios cooperativistas essenciais para a nossa atividade de transporte de passageiros.',
      'A troca de ideias evidenciou a força do modelo cooperativo: uma estrutura justa, democrática e transparente, onde os motoristas não são apenas prestadores de serviço, mas donos e protagonistas do próprio negócio.',
      'Além das discussões estratégicas e do aprendizado coletivo, o encontro celebrou os avanços tecnológicos do aplicativo da Coop63 e a expansão de parcerias com redes de benefícios que reduzem os custos do dia a dia dos nossos cooperados.',
      '📅 Data: 7 de novembro (sábado)\n⏰ Horário: das 9h às 12h\n📍 Local: Auditório da DPE-TO (https://maps.app.goo.gl/DwZer5jK22cY6DWD7)'
    ],
    date: '7 de novembro de 2026',
    isoDate: '2026-11-07',
    readTime: '4 min de leitura'
  },
  {
    id: 6,
    slug: 'novos-pontos-embarque-desembarque-mapeados',
    image: newsAppImg,
    status: 'Rascunho',
    category: 'Comunicado',
    title: 'Novos pontos de embarque e desembarque mapeados na cidade',
    summary: 'Confira os novos pontos de apoio para mais comodidade nas suas viagens. Mapeamos os locais mais estratégicos.',
    content: [
      'A Coop63 acaba de inaugurar novos pontos estratégicos de apoio, embarque e desembarque nas principais vias e centros comerciais da cidade.',
      'A iniciativa foi desenvolvida em conjunto com cooperados e usuários, visando garantir maior segurança nas paradas, áreas cobertas para espera e facilidade de acesso em horários de pico.',
      'Os novos locais contam com sinalização orientativa no aplicativo tanto para passageiros quanto para os motoristas cooperados. Consulte o mapa no app para conferir o ponto mais próximo de você.'
    ],
    date: '30 de outubro de 2026',
    isoDate: '2026-10-30',
    readTime: '3 min de leitura'
  },
  {
    id: 5,
    slug: 'campanha-motorista-valorizado-reconhecido',
    image: driverCoopShirtImg,
    status: 'Publicado',
    category: 'Motoristas',
    title: 'Campanha: Motorista Valorizado e Reconhecido',
    summary: 'A Coop63 valoriza quem move a nossa cidade! Conheça as premiações e incentivos exclusivos para os cooperados este mês.',
    content: [
      'Neste mês, a Coop63 lança oficialmente a campanha "Motorista Valorizado", um programa de reconhecimento contínuo para os cooperados com melhores taxas de avaliação e pontualidade.',
      'Além de menores taxas administrativas da categoria, os motoristas participantes concorrem a vales de combustível, revisões veiculares completas e benefícios exclusivos da cooperativa.',
      '"Nosso objetivo é demonstrar que no modelo cooperativista todos crescem juntos e o trabalho de cada um faz a diferença", destacou a diretoria da Coop63.'
    ],
    date: '25 de outubro de 2026',
    isoDate: '2026-10-25',
    readTime: '4 min de leitura'
  },
  {
    id: 4,
    slug: 'dicas-seguranca-praticidade-viagens-diarias',
    image: passengerNaturalImg,
    status: 'Publicado',
    category: 'Passageiros',
    title: 'Dicas de segurança e praticidade para suas viagens diárias',
    summary: 'Confira nossas recomendações para uma viagem ainda mais segura, desde a solicitação até a chegada ao seu destino.',
    content: [
      'A segurança e a tranquilidade dos passageiros são pilares fundamentais da Coop63. Para que sua experiência seja impecável em cada corrida, preparamos algumas recomendações essenciais:',
      '1. Sempre confira a placa, o modelo do veículo e o nome do motorista exibidos no aplicativo antes de embarcar.',
      '2. Utilize o compartilhamento de rota em tempo real com familiares ou amigos diretamente pelo botão do app.',
      '3. Avalie o motorista ao término da corrida; seu feedback é indispensável para mantermos o alto padrão de serviço.'
    ],
    date: '20 de outubro de 2026',
    isoDate: '2026-10-20',
    readTime: '3 min de leitura'
  },
  {
    id: 3,
    slug: 'assembleia-geral-ordinaria-prestacao-contas',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp',
    status: 'Rascunho',
    category: 'Coop63',
    title: 'Assembleia Geral Ordinária de Prestação de Contas',
    summary: 'Participe da assembleia da cooperativa e ajude a deliberar sobre novos investimentos e melhorias para a nossa frota.',
    content: [
      'Convidamos todos os membros e cooperados para a nossa Assembleia Geral Ordinária, que ocorrerá na sede da cooperativa com transmissão online.',
      'Na pauta estarão a prestação de contas do último exercício financeiro, a apresentação das metas de expansão tecnológica para o próximo semestre e a votação de novos benefícios para a categoria.',
      'A participação de cada cooperado é essencial para o fortalecimento da nossa democracia interna.'
    ],
    date: '14 de outubro de 2026',
    isoDate: '2026-10-14',
    readTime: '2 min de leitura'
  },
  {
    id: 2,
    slug: 'parceria-redes-postos-combustivel',
    image: 'https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&fm=webp',
    status: 'Rascunho',
    category: 'Motoristas',
    title: 'Parceria com Redes de Postos de Combustível',
    summary: 'Fechamos uma nova parceria com redes de postos, oferecendo descontos expressivos no litro do combustível para motoristas cadastrados.',
    content: [
      'Buscando sempre reduzir os custos operacionais dos nossos cooperados, a Coop63 firmou convênio com mais de 15 postos de combustíveis na região.',
      'Para usufruir do desconto imediato na bomba, basta apresentar o crachá digital ativo no aplicativo da Coop63 no momento do pagamento.',
      'O desconto é válido para gasolina, etanol e GNV em todas as unidades credenciadas.'
    ],
    date: '06 de outubro de 2026',
    isoDate: '2026-10-06',
    readTime: '3 min de leitura'
  },
  {
    id: 1,
    slug: 'atualizacao-aplicativo-coop63-versao-2-4',
    image: newsAppImg,
    status: 'Publicado',
    category: 'Coop63',
    title: 'Nova atualização do Aplicativo Coop63 disponível para download',
    summary: 'Versão 2.4 traz melhorias de estabilidade, menor consumo de bateria e cálculo de trajetos mais veloz.',
    content: [
      'A equipe de tecnologia da Coop63 acaba de lançar a versão 2.4 dos aplicativos para passageiro e motorista na Google Play e Apple App Store.',
      'Esta atualização reduz em até 30% o consumo de bateria durante corridas longas, otimiza o algoritmo de GPS para prever desvios de trânsito em tempo real e introduz novas opções de acessibilidade.',
      'Atualize seu aplicativo agora mesmo pela sua loja oficial para aproveitar todas as novidades.'
    ],
    date: '01 de outubro de 2026',
    isoDate: '2026-10-01',
    readTime: '2 min de leitura'
  }
];

/**
 * Apenas notícias com status 'Publicado' são exibidas no site, sitemap e cards de compartilhamento.
 */
export const publishedNewsArticles: NewsItem[] = newsArticles.filter(
  (article) => article.status === 'Publicado'
);
