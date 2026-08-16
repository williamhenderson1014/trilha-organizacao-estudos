// Dados de exemplo. Tudo o que o backend devolveria mais tarde ja esta no formato
// final aqui, entao trocar mock por API depois nao mexe em nenhum componente.

export type Dificuldade = 'tranquila' | 'media' | 'dificil'

export type Materia = {
  id: string
  nome: string
  professor: string
  progresso: number // 0 a 100, conteudo do semestre ja coberto
  dificuldade: Dificuldade
  horasSemana: number
  acertos: number // percentual de acerto nos exercicios
}

export type Tarefa = {
  id: string
  titulo: string
  materiaId: string
  prazo: string
  diasParaPrazo: number
  tipo: 'Exercícios' | 'Leitura' | 'Revisão' | 'Trabalho' | 'Simulado'
  concluida: boolean
}

export type Bloco = {
  id: string
  materiaId: string
  dia: number // 0 = segunda
  faixa: number // indice da faixa de horario
  duracao: number // em faixas
  tipo: 'Estudo' | 'Revisão' | 'Exercícios'
  concluido: boolean
}

export type Meta = {
  id: string
  titulo: string
  feito: number
  alvo: number
  unidade: string
  emDia: boolean
}

export const ALUNO = {
  nome: 'Stevão R.',
  iniciais: 'SR',
  curso: 'Engenharia · 4º período',
}

export const DIAS = [
  { curto: 'Seg', data: '11' },
  { curto: 'Ter', data: '12' },
  { curto: 'Qua', data: '13' },
  { curto: 'Qui', data: '14' },
  { curto: 'Sex', data: '15' },
  { curto: 'Sáb', data: '16' },
  { curto: 'Dom', data: '17' },
]

export const HOJE = 5 // sabado

export const FAIXAS = ['08h', '10h', '14h', '16h', '19h', '21h']

export const MATERIAS: Materia[] = [
  {
    id: 'calc',
    nome: 'Cálculo II',
    professor: 'Prof. Andrade',
    progresso: 41,
    dificuldade: 'dificil',
    horasSemana: 6.5,
    acertos: 52,
  },
  {
    id: 'fis',
    nome: 'Física III',
    professor: 'Profa. Lemos',
    progresso: 58,
    dificuldade: 'dificil',
    horasSemana: 4,
    acertos: 61,
  },
  {
    id: 'alg',
    nome: 'Álgebra Linear',
    professor: 'Prof. Duarte',
    progresso: 74,
    dificuldade: 'media',
    horasSemana: 3.5,
    acertos: 78,
  },
  {
    id: 'prog',
    nome: 'Programação',
    professor: 'Profa. Vieira',
    progresso: 88,
    dificuldade: 'tranquila',
    horasSemana: 2.5,
    acertos: 91,
  },
  {
    id: 'quim',
    nome: 'Química Geral',
    professor: 'Prof. Sanches',
    progresso: 66,
    dificuldade: 'media',
    horasSemana: 3,
    acertos: 73,
  },
  {
    id: 'est',
    nome: 'Estatística',
    professor: 'Profa. Nunes',
    progresso: 52,
    dificuldade: 'media',
    horasSemana: 2,
    acertos: 69,
  },
]

export const TAREFAS: Tarefa[] = [
  {
    id: 't1',
    titulo: 'Lista 7 de integrais por partes',
    materiaId: 'calc',
    prazo: 'segunda',
    diasParaPrazo: 2,
    tipo: 'Exercícios',
    concluida: false,
  },
  {
    id: 't2',
    titulo: 'Refazer os 4 erros da prova de Física',
    materiaId: 'fis',
    prazo: 'hoje',
    diasParaPrazo: 0,
    tipo: 'Revisão',
    concluida: false,
  },
  {
    id: 't3',
    titulo: 'Relatório do laboratório de circuitos',
    materiaId: 'fis',
    prazo: 'quarta',
    diasParaPrazo: 4,
    tipo: 'Trabalho',
    concluida: false,
  },
  {
    id: 't4',
    titulo: 'Autovalores e autovetores, capítulo 6',
    materiaId: 'alg',
    prazo: 'terça',
    diasParaPrazo: 3,
    tipo: 'Leitura',
    concluida: false,
  },
  {
    id: 't5',
    titulo: 'Simulado de estequiometria',
    materiaId: 'quim',
    prazo: 'sexta',
    diasParaPrazo: 6,
    tipo: 'Simulado',
    concluida: false,
  },
  {
    id: 't6',
    titulo: 'Entregar o projeto de listas encadeadas',
    materiaId: 'prog',
    prazo: 'ontem',
    diasParaPrazo: -1,
    tipo: 'Trabalho',
    concluida: true,
  },
  {
    id: 't7',
    titulo: 'Resumo de distribuição normal',
    materiaId: 'est',
    prazo: 'quinta',
    diasParaPrazo: 5,
    tipo: 'Leitura',
    concluida: false,
  },
  {
    id: 't8',
    titulo: 'Lista 6 de derivadas parciais',
    materiaId: 'calc',
    prazo: 'ontem',
    diasParaPrazo: -1,
    tipo: 'Exercícios',
    concluida: true,
  },
]

export const BLOCOS: Bloco[] = [
  { id: 'b1', materiaId: 'calc', dia: 0, faixa: 0, duracao: 1, tipo: 'Estudo', concluido: true },
  { id: 'b2', materiaId: 'prog', dia: 0, faixa: 3, duracao: 1, tipo: 'Exercícios', concluido: true },
  { id: 'b3', materiaId: 'fis', dia: 1, faixa: 1, duracao: 1, tipo: 'Estudo', concluido: true },
  { id: 'b4', materiaId: 'alg', dia: 1, faixa: 4, duracao: 1, tipo: 'Revisão', concluido: true },
  { id: 'b5', materiaId: 'calc', dia: 2, faixa: 0, duracao: 1, tipo: 'Estudo', concluido: true },
  { id: 'b6', materiaId: 'quim', dia: 2, faixa: 2, duracao: 1, tipo: 'Estudo', concluido: true },
  { id: 'b7', materiaId: 'est', dia: 2, faixa: 5, duracao: 1, tipo: 'Exercícios', concluido: false },
  { id: 'b8', materiaId: 'fis', dia: 3, faixa: 1, duracao: 1, tipo: 'Revisão', concluido: true },
  { id: 'b9', materiaId: 'calc', dia: 3, faixa: 4, duracao: 1, tipo: 'Exercícios', concluido: false },
  { id: 'b10', materiaId: 'alg', dia: 4, faixa: 2, duracao: 1, tipo: 'Estudo', concluido: false },
  { id: 'b11', materiaId: 'prog', dia: 4, faixa: 5, duracao: 1, tipo: 'Estudo', concluido: false },
  { id: 'b12', materiaId: 'calc', dia: 5, faixa: 1, duracao: 1, tipo: 'Revisão', concluido: false },
  { id: 'b13', materiaId: 'fis', dia: 5, faixa: 3, duracao: 1, tipo: 'Exercícios', concluido: false },
  { id: 'b14', materiaId: 'quim', dia: 6, faixa: 2, duracao: 1, tipo: 'Revisão', concluido: false },
  { id: 'b15', materiaId: 'est', dia: 6, faixa: 4, duracao: 1, tipo: 'Estudo', concluido: false },
]

export const METAS: Meta[] = [
  { id: 'm1', titulo: 'Horas de estudo na semana', feito: 17, alvo: 22, unidade: 'h', emDia: true },
  { id: 'm2', titulo: 'Listas de Cálculo entregues', feito: 4, alvo: 7, unidade: '', emDia: false },
  { id: 'm3', titulo: 'Capítulos lidos no mês', feito: 9, alvo: 12, unidade: '', emDia: true },
  { id: 'm4', titulo: 'Simulados feitos antes da P2', feito: 1, alvo: 4, unidade: '', emDia: false },
]

// Horas estudadas por dia na semana, com a meta diaria de referencia.
export const HORAS_SEMANA = [3.5, 2, 4, 3, 2.5, 2, 0]
export const META_DIARIA = 3

export const SUGESTOES = [
  {
    id: 's1',
    titulo: 'Puxe Cálculo II para a manhã',
    texto:
      'Seus blocos de Cálculo estão caindo às 19h, e é onde você mais marca "não terminei". Nas manhãs de terça e quinta você fecha quase tudo.',
    porque: 'Cálculo II',
    detalhe: '52% de acerto, o menor entre as seis matérias',
    acento: true,
  },
  {
    id: 's2',
    titulo: 'Refazer erros vale mais que lista nova',
    texto:
      'Física III tem 4 questões erradas da última prova sem revisão. Refazer erro antigo sobe mais nota que começar a lista seguinte.',
    porque: 'Física III',
    detalhe: 'a revisão dos erros está parada há 9 dias',
    acento: true,
  },
  {
    id: 's3',
    titulo: 'Corte 30 min de Programação',
    texto:
      'Você está 88% do conteúdo e 91% de acerto aqui. Dá para tirar meia hora dessa matéria e devolver para Cálculo sem perder nada.',
    porque: 'Programação',
    detalhe: 'a matéria mais adiantada do semestre',
    acento: false,
  },
]
