export const NAV_LINKS = [
  { href: '#seletor', label: 'Seu carro' },
  { href: '#antes-depois', label: 'Transformação' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#orcamento', label: 'Orçamento' },
  { href: '#faq', label: 'Dúvidas' },
]

export const TRUST_POINTS = [
  { title: 'Cuidado técnico', text: 'Etapas definidas para cada superfície do carro.' },
  { title: 'Avaliação personalizada', text: 'Você recebe a indicação certa para o seu veículo.' },
  { title: 'Atendimento organizado', text: 'Escopo explicado antes e conversa direto no WhatsApp.' },
]

/* ------------------------------------------------------------------ */
/* Serviços                                                            */
/* ------------------------------------------------------------------ */

export type ServiceId = 'lavagem' | 'polimento' | 'vitrificacao' | 'higienizacao'
export type ProblemId = 'sem-brilho' | 'riscos' | 'interior' | 'protecao' | 'lavagem'

export const PHOTOGRAPHS = {
  polishing: {
    src: '/images/polishing.webp',
    alt: 'Profissional aplicando polimento com politriz em uma pintura vermelha.',
    source: 'https://www.pexels.com/photo/man-polishing-red-car-in-garage-setting-37809565/',
  },
  foam: {
    src: '/images/foam-wash.webp',
    alt: 'SUV coberto por espuma durante a lavagem.',
    source: 'https://www.pexels.com/photo/luxury-suv-covered-with-soap-at-car-wash-28995189/',
  },
  wheel: {
    src: '/images/wheel-detail.webp',
    alt: 'Detalhe de roda esportiva de liga leve.',
    source: 'https://www.pexels.com/photo/silver-rims-of-sports-car-20408753/',
  },
  interior: {
    src: '/images/interior-cleaning.webp',
    alt: 'Profissional limpando o interior de um veículo.',
    source: 'https://www.pexels.com/photo/a-man-in-black-jacket-cleaning-the-seat-of-a-car-6873185/',
  },
  paint: {
    src: '/images/paint-detail.webp',
    alt: 'Detalhe de farol e carroceria sob luz refletida.',
    source: 'https://www.pexels.com/photo/light-of-a-silver-car-20381587/',
  },
  comparisonMercedesAfter: {
    src: '/images/comparison-mercedes-after.webp',
    alt: 'Mercedes-Benz prateado visto de lado, com farol e roda dianteira em destaque.',
    source: 'https://images.pexels.com/photos/6109512/pexels-photo-6109512.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  comparisonInteriorAfter: {
    src: '/images/comparison-beige-interior-after.webp',
    alt: 'Interior de veículo com bancos de couro bege.',
    source: 'https://images.pexels.com/photos/15223424/pexels-photo-15223424.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },
  bodywork: {
    src: '/images/bodywork-detail.webp',
    alt: 'Close de farol e grade de um automóvel clássico.',
    source: 'https://www.pexels.com/photo/close-up-of-vintage-car-headlight-and-grille-30767229/',
  },
  hero: {
    src: '/images/detailing-hero-studio.webp',
    alt: 'Carro esportivo preto em destaque em uma oficina automotiva iluminada.',
    source: 'https://www.pexels.com/photo/black-sports-car-in-an-auto-repair-shop-15085608/',
  },
} as const

export const SERVICES: ReadonlyArray<{
  id: ServiceId
  problemId: ProblemId
  tag: string
  name: string
  title: string
  problem: string
  benefit: string
  items: readonly string[]
  cta: string
  span: string
  image: (typeof PHOTOGRAPHS)[keyof typeof PHOTOGRAPHS]
}> = [
  {
    id: 'lavagem',
    problemId: 'lavagem',
    tag: 'Manutenção',
    name: 'Lavagem detalhada',
    title: 'Tire a sujeira que a lavagem rápida deixa.',
    problem: 'A lavagem comum deixa passar rodas, caixas de roda e vãos de porta.',
    benefit: 'Carro limpo por inteiro, com método que preserva a pintura.',
    items: ['Pré-lavagem com espuma', 'Rodas e caixas de roda', 'Secagem sem arrastar sujeira'],
    cta: 'Quero uma lavagem completa',
    span: 'lg:col-span-7',
    image: PHOTOGRAPHS.foam,
  },
  {
    id: 'polimento',
    problemId: 'sem-brilho',
    tag: 'Correção',
    name: 'Polimento técnico',
    title: 'Recupere a presença da pintura.',
    problem: 'Marcas leves e perda de brilho tiram a presença da pintura.',
    benefit: 'A avaliação mostra o que pode ser corrigido com segurança.',
    items: ['Avaliação da pintura', 'Correção por etapas', 'Refino e acabamento'],
    cta: 'Quero avaliar minha pintura',
    span: 'lg:col-span-5',
    image: PHOTOGRAPHS.polishing,
  },
  {
    id: 'vitrificacao',
    problemId: 'protecao',
    tag: 'Proteção',
    name: 'Vitrificação',
    title: 'Proteja a pintura e facilite a limpeza.',
    problem: 'Sem proteção, sol, chuva e sujeira agem direto no verniz.',
    benefit: 'Repele água e facilita a lavagem. A durabilidade varia conforme produto e manutenção.',
    items: ['Preparação da superfície', 'Aplicação controlada', 'Orientação de manutenção'],
    cta: 'Quero proteger meu carro',
    span: 'lg:col-span-5',
    image: PHOTOGRAPHS.paint,
  },
  {
    id: 'higienizacao',
    problemId: 'interior',
    tag: 'Interior',
    name: 'Higienização interna',
    title: 'Entre no carro e sinta a diferença.',
    problem: 'Manchas, poeira e odores tiram o conforto de quem dirige.',
    benefit: 'Bancos, carpetes e painéis tratados conforme cada material.',
    items: ['Bancos e carpetes', 'Painéis e plásticos', 'Forro, portas e detalhes'],
    cta: 'Quero avaliar o interior',
    span: 'lg:col-span-7',
    image: PHOTOGRAPHS.interior,
  },
]

export function getService(id: ServiceId) {
  return SERVICES.find((service) => service.id === id) ?? SERVICES[0]
}

/* ------------------------------------------------------------------ */
/* Seletor "Qual cuidado seu carro precisa?"                           */
/* ------------------------------------------------------------------ */

export const VEHICLES = [
  { id: 'passeio', label: 'Carro de passeio', hint: 'Sedã, hatch ou esportivo' },
  { id: 'suv', label: 'SUV ou picape', hint: 'Veículos maiores' },
  { id: 'moto', label: 'Moto', hint: 'Duas rodas' },
] as const

export const PROBLEMS: ReadonlyArray<{ id: ProblemId; label: string; service: ServiceId }> = [
  { id: 'sem-brilho', label: 'Pintura sem brilho', service: 'polimento' },
  { id: 'riscos', label: 'Pequenos riscos ou marcas', service: 'polimento' },
  { id: 'interior', label: 'Sujeira e manchas no interior', service: 'higienizacao' },
  { id: 'protecao', label: 'Falta de proteção da pintura', service: 'vitrificacao' },
  { id: 'lavagem', label: 'Preciso de uma lavagem completa', service: 'lavagem' },
]

export const GOALS = [
  { id: 'orcamento', label: 'Solicitar orçamento', hint: 'Receber valores após a avaliação', verb: 'solicitar um orçamento' },
  { id: 'avaliacao', label: 'Agendar avaliação', hint: 'Combinar um horário', verb: 'agendar uma avaliação' },
  { id: 'duvidas', label: 'Tirar dúvidas', hint: 'Conversar antes de decidir', verb: 'tirar algumas dúvidas' },
] as const

export type VehicleId = (typeof VEHICLES)[number]['id']
export type GoalId = (typeof GOALS)[number]['id']

export const RECOMMENDATIONS: Record<ProblemId, { headline: string; reason: string; next?: string }> = {
  'sem-brilho': {
    headline: 'Uma avaliação para polimento técnico pode ser o melhor ponto de partida.',
    reason:
      'Pintura sem brilho costuma ter relação com micromarcas e desgaste leve do verniz. Na avaliação, vemos o que pode ser corrigido com segurança.',
    next: 'Depois da correção, vale conversar sobre vitrificação para manter o resultado protegido.',
  },
  riscos: {
    headline: 'Uma avaliação para polimento técnico pode ser o melhor ponto de partida.',
    reason:
      'Marcas leves, em muitos casos, podem ser reduzidas com polimento. Marcas profundas nem sempre saem, e por isso a avaliação vem antes de qualquer correção.',
    next: 'Se a pintura estiver em boa condição, a vitrificação ajuda a protegê-la depois.',
  },
  interior: {
    headline: 'Uma higienização interna pode ser o melhor ponto de partida.',
    reason:
      'Cada material pede um cuidado: couro, tecido, alcantara e plásticos. A avaliação indica o que dá para tratar em cada área do interior.',
  },
  protecao: {
    headline: 'Uma avaliação para vitrificação pode ser o melhor ponto de partida.',
    reason:
      'A proteção funciona melhor sobre uma pintura preparada. A avaliação mostra se basta limpar bem a superfície ou se vale corrigir algo antes de proteger.',
    next: 'Se houver marcas leves, o polimento costuma vir antes do revestimento.',
  },
  lavagem: {
    headline: 'Uma lavagem detalhada pode ser o melhor ponto de partida.',
    reason:
      'Ela cobre as áreas que a lavagem comum deixa passar, como rodas, caixas de roda e vãos de porta, e ajuda a enxergar a real condição da pintura.',
    next: 'Com a pintura limpa, fica mais fácil avaliar se há algo a corrigir ou proteger.',
  },
}

export const VEHICLE_NOTES: Record<VehicleId, string> = {
  passeio: 'A avaliação considera o tamanho e o tipo de pintura do carro.',
  suv: 'Em veículos maiores, a avaliação considera a extensão da carroceria e as áreas de maior exposição.',
  moto: 'Em motos, a avaliação considera tanque, carenagens e peças de acabamento.',
}

/* ------------------------------------------------------------------ */
/* Antes e depois (simulação demonstrativa)                            */
/* ------------------------------------------------------------------ */

export const COMPARISONS = [
  {
    id: 'farol',
    label: 'Revitalização de faróis',
    src: PHOTOGRAPHS.paint.src,
    beforeSrc: '/images/oxidized-headlight-before-detailing.png',
    alt: PHOTOGRAPHS.paint.alt,
  },
  {
    id: 'lavagem',
    label: 'Lavagem externa',
    src: PHOTOGRAPHS.comparisonMercedesAfter.src,
    beforeSrc: '/images/Dusty-Silver-Luxury-Car-Before-Detailing.png',
    alt: PHOTOGRAPHS.comparisonMercedesAfter.alt,
  },
  {
    id: 'higienizacao',
    label: 'Higienização interna',
    src: PHOTOGRAPHS.comparisonInteriorAfter.src,
    beforeSrc: '/images/Dirty-Beige-Leather-Car-Interior-Before-Detailing.png',
    alt: PHOTOGRAPHS.comparisonInteriorAfter.alt,
  },
] as const

/* ------------------------------------------------------------------ */
/* Galeria                                                             */
/* ------------------------------------------------------------------ */

export const GALLERY = [
  {
    ...PHOTOGRAPHS.polishing,
    label: 'Polimento em andamento',
    className: 'col-span-2 aspect-[16/10] lg:col-span-7 lg:row-span-2 lg:aspect-auto',
    sizes: '(min-width: 1024px) 58vw, 100vw',
  },
  {
    ...PHOTOGRAPHS.foam,
    label: 'Pré-lavagem com espuma',
    className: 'aspect-[4/5] lg:col-span-5 lg:aspect-auto',
    sizes: '(min-width: 1024px) 40vw, 50vw',
  },
  {
    ...PHOTOGRAPHS.wheel,
    label: 'Detalhe de roda',
    className: 'aspect-[4/5] lg:col-span-5 lg:aspect-auto',
    sizes: '(min-width: 1024px) 40vw, 50vw',
  },
  {
    ...PHOTOGRAPHS.interior,
    label: 'Cuidado do interior',
    className: 'aspect-[4/5] lg:col-span-4 lg:aspect-[3/4]',
    sizes: '(min-width: 1024px) 33vw, 50vw',
  },
  {
    ...PHOTOGRAPHS.paint,
    label: 'Luz sobre a carroceria',
    className: 'aspect-[4/5] lg:col-span-4 lg:aspect-[3/4]',
    sizes: '(min-width: 1024px) 33vw, 50vw',
  },
  {
    ...PHOTOGRAPHS.bodywork,
    label: 'Farol e grade em detalhe',
    className: 'col-span-2 aspect-[16/10] lg:col-span-4 lg:aspect-[3/4]',
    sizes: '(min-width: 1024px) 33vw, 100vw',
  },
]

/* ------------------------------------------------------------------ */
/* Diferenciais, orçamento e FAQ                                       */
/* ------------------------------------------------------------------ */

export const DIFFERENTIALS = [
  {
    title: 'Avaliação antes de executar',
    text: 'Você entende o que será feito e por quê, antes de aprovar qualquer etapa.',
  },
  {
    title: 'Cuidado adequado a cada superfície',
    text: 'Produtos e técnicas escolhidos conforme o material: verniz, couro, tecido, plástico ou alcantara.',
  },
  {
    title: 'Atendimento organizado',
    text: 'Contato simples, escopo explicado e agendamento sem complicação.',
  },
]

export const QUOTE_STEPS = [
  { title: 'Informe o modelo', text: 'Marca, modelo e ano do veículo.' },
  { title: 'Conte o que melhorar', text: 'Brilho, marcas, interior ou proteção.' },
  { title: 'Envie fotos, se quiser', text: 'Ajudam a entender a condição do carro.' },
  { title: 'Converse sobre as opções', text: 'Indicamos o serviço e explicamos o escopo.' },
]

export const FAQ = [
  {
    q: 'Qual a diferença entre lavagem detalhada e lavagem comum?',
    a: 'A lavagem detalhada tem mais etapas e atenção a áreas que a lavagem rápida costuma ignorar, como caixas de roda, frisos e vãos de porta, sempre com técnicas que buscam preservar a pintura.',
  },
  {
    q: 'O polimento técnico elimina todos os riscos?',
    a: 'Não necessariamente. O resultado depende da profundidade das marcas e da espessura do verniz. Por isso a avaliação vem antes de qualquer correção, e você sabe o que é possível antes de aprovar.',
  },
  {
    q: 'O que é vitrificação e quanto tempo dura?',
    a: 'É a aplicação de um revestimento protetor sobre a pintura previamente preparada, que facilita a limpeza e realça o brilho. A durabilidade varia conforme o produto, o uso do carro e a manutenção.',
  },
  {
    q: 'A higienização interna serve para qualquer revestimento?',
    a: 'Sim, com ajustes. Couro, tecido, alcantara e plásticos pedem produtos e técnicas diferentes, e o processo é adaptado a cada material.',
  },
  {
    q: 'O seletor de serviços faz um diagnóstico do meu carro?',
    a: 'Não. Ele dá uma sugestão preliminar com base no que você respondeu. A indicação definitiva só vem depois de avaliar o veículo.',
  },
  {
    q: 'Preciso deixar o carro o dia todo?',
    a: 'Depende do serviço. Uma lavagem detalhada é mais rápida; polimento e vitrificação exigem mais etapas e tempo de cura. O prazo é informado no orçamento.',
  },
  {
    q: 'Como solicito um orçamento ou agendamento?',
    a: 'Pelo seletor ou pelo botão de WhatsApp desta página. Nesta demonstração, valores, prazos e horários não são informados, porque a empresa é fictícia.',
  },
  {
    q: 'Esta empresa é real?',
    a: 'Não. Studio Black Auto Detail é uma marca fictícia criada para demonstração. As fotografias são ilustrativas e não representam serviços ou clientes reais. Não há endereço, telefone, preços ou avaliações reais nesta página.',
  },
]
