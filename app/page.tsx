'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ALUNO,
  BLOCOS,
  DIAS,
  FAIXAS,
  HOJE,
  HORAS_SEMANA,
  MATERIAS,
  METAS,
  META_DIARIA,
  SUGESTOES,
  TAREFAS,
} from '@/lib/dados'
import {
  Alerta,
  Alvo,
  Chama,
  Check,
  Grafico,
  Livro,
  Marca,
  Raio,
  Relogio,
  Seta,
} from '@/components/Icones'

const RAIO_ANEL = 24
const VOLTA = 2 * Math.PI * RAIO_ANEL

/* -------------------------------------------------------------------------- */

function useContador(alvo: number, casas = 0) {
  const [valor, setValor] = useState(0)
  const anterior = useRef(0)

  useEffect(() => {
    const de = anterior.current
    anterior.current = alvo
    const inicio = performance.now()
    const duracao = 780
    let quadro = 0

    const passo = (agora: number) => {
      const t = Math.min(1, (agora - inicio) / duracao)
      const suave = 1 - Math.pow(1 - t, 3)
      setValor(de + (alvo - de) * suave)
      if (t < 1) quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [alvo])

  return valor.toFixed(casas)
}

function Indicador({
  icone,
  rotulo,
  valor,
  unidade,
  nota,
  destaque,
  casas = 0,
  atraso = 0,
}: {
  icone: React.ReactNode
  rotulo: string
  valor: number
  unidade?: string
  nota: string
  destaque?: string
  casas?: number
  atraso?: number
}) {
  const mostrado = useContador(valor, casas)
  return (
    <div className="indicador revelar" style={{ animationDelay: `${atraso}ms` }}>
      <div className="indicador-topo">
        <span>{rotulo}</span>
        {icone}
      </div>
      <b>
        {mostrado}
        {unidade ? <i>{unidade}</i> : null}
      </b>
      <small>
        {destaque ? <u>{destaque}</u> : null} {nota}
      </small>
    </div>
  )
}

function Anel({ valor, atencao }: { valor: number; atencao: boolean }) {
  const preenchido = VOLTA * (1 - valor / 100)
  return (
    <div className={`anel${atencao ? ' atencao' : ''}`}>
      <svg width="54" height="54" viewBox="0 0 54 54" aria-hidden>
        <circle className="trilho" cx="27" cy="27" r={RAIO_ANEL} />
        <circle
          className="valor"
          cx="27"
          cy="27"
          r={RAIO_ANEL}
          strokeDasharray={VOLTA}
          strokeDashoffset={preenchido}
          style={{ ['--volta' as string]: `${VOLTA}` }}
        />
      </svg>
      <b>{valor}%</b>
    </div>
  )
}

/* -------------------------------------------------------------------------- */

export default function Pagina() {
  const [tarefas, setTarefas] = useState(TAREFAS)
  const [blocos, setBlocos] = useState(BLOCOS)
  const [filtro, setFiltro] = useState<'todas' | 'pendentes' | 'feitas'>('todas')
  const [materiaSel, setMateriaSel] = useState<string | null>(null)
  const [aba, setAba] = useState('Painel')

  const porId = useMemo(() => Object.fromEntries(MATERIAS.map((m) => [m.id, m])), [])

  const feitas = tarefas.filter((t) => t.concluida).length
  const horasFeitas = HORAS_SEMANA.reduce((s, h) => s + h, 0)
  const blocosFeitos = blocos.filter((b) => b.concluido).length

  const visiveis = tarefas.filter((t) => {
    if (materiaSel && t.materiaId !== materiaSel) return false
    if (filtro === 'pendentes') return !t.concluida
    if (filtro === 'feitas') return t.concluida
    return true
  })

  const alternaTarefa = (id: string) =>
    setTarefas((ts) => ts.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)))

  const alternaBloco = (id: string) =>
    setBlocos((bs) => bs.map((b) => (b.id === id ? { ...b, concluido: !b.concluido } : b)))

  const maiorHora = Math.max(...HORAS_SEMANA, META_DIARIA) * 1.15
  const proximo = tarefas.find((t) => !t.concluida && t.diasParaPrazo <= 0) ?? tarefas.find((t) => !t.concluida)

  return (
    <>
      {/* ------------------------------ topo ------------------------------ */}
      <header className="topo">
        <div className="casca topo-interno">
          <div className="marca">
            <span className="marca-selo">
              <Marca />
            </span>
            Trilha
          </div>
          <nav className="nav">
            {['Painel', 'Matérias', 'Cronograma', 'Progresso'].map((item) => (
              <button
                key={item}
                className={aba === item ? 'ativo' : ''}
                onClick={() => setAba(item)}
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="conta">
            <div className="conta-nome">
              <strong>{ALUNO.nome}</strong>
              <span>{ALUNO.curso}</span>
            </div>
            <div className="avatar">{ALUNO.iniciais}</div>
          </div>
        </div>
      </header>

      <main className="casca">
        {/* --------------------------- abertura --------------------------- */}
        <section className="abertura">
          <div className="revelar">
            <span className="etiqueta">Semana de 11 a 17 de agosto</span>
            <h1 style={{ marginTop: 10 }}>
              Bom te ver, Stevão.
              <br />
              Faltam <em>5 horas</em> para bater a meta da semana.
            </h1>
            <p>
              Cálculo II é a matéria que está segurando o resto. Ela some do seu cronograma sempre
              no mesmo horário, e a plataforma já reorganizou a semana em volta disso.
            </p>
          </div>

          <div className="foco revelar" style={{ animationDelay: '90ms' }}>
            <span>Próximo da fila</span>
            <strong>{proximo ? proximo.titulo : 'Tudo em dia por aqui'}</strong>
            <small>
              {proximo
                ? `${porId[proximo.materiaId].nome} · entrega ${proximo.prazo}`
                : 'Nenhuma tarefa pendente nesta semana'}
            </small>
            <div className="foco-barra">
              <i style={{ width: `${Math.round((feitas / tarefas.length) * 100)}%` }} />
            </div>
            <small>
              {feitas} de {tarefas.length} tarefas concluídas
            </small>
          </div>
        </section>

        {/* -------------------------- indicadores -------------------------- */}
        <div className="indicadores">
          <Indicador
            rotulo="Horas na semana"
            valor={horasFeitas}
            unidade="h"
            casas={1}
            icone={<Relogio />}
            destaque="meta 22h"
            nota="· 5h restantes"
            atraso={0}
          />
          <Indicador
            rotulo="Tarefas concluídas"
            valor={feitas}
            icone={<Check />}
            destaque={`de ${tarefas.length}`}
            nota="nesta semana"
            atraso={70}
          />
          <Indicador
            rotulo="Sequência de dias"
            valor={12}
            unidade=" dias"
            icone={<Chama />}
            destaque="recorde 18"
            nota="· não quebre hoje"
            atraso={140}
          />
          <Indicador
            rotulo="Blocos cumpridos"
            valor={blocosFeitos}
            icone={<Alvo />}
            destaque={`de ${blocos.length}`}
            nota="no cronograma"
            atraso={210}
          />
        </div>

        {/* -------------------------- cronograma -------------------------- */}
        <section className="secao">
          <div className="titulo-secao">
            <div>
              <span className="etiqueta">Cronograma</span>
              <h2 style={{ marginTop: 4 }}>Sua semana, hora a hora</h2>
            </div>
            <p>
              Clique num bloco para marcar como cumprido. O que você cumpre e o que você fura vira o
              dado que alimenta as sugestões lá embaixo.
            </p>
          </div>

          <div className="cronograma">
            <div className="grade">
              <div className="grade-cabeca" />
              {DIAS.map((d, i) => (
                <div key={d.curto} className={`grade-cabeca${i === HOJE ? ' hoje' : ''}`}>
                  <span>{d.curto}</span>
                  <b>{d.data}</b>
                </div>
              ))}

              {FAIXAS.map((faixa, linha) => (
                <div key={faixa} style={{ display: 'contents' }}>
                  <div className="grade-hora">{faixa}</div>
                  {DIAS.map((_, dia) => {
                    const bloco = blocos.find((b) => b.dia === dia && b.faixa === linha)
                    return (
                      <div
                        key={`${dia}-${linha}`}
                        className={`grade-celula${dia === HOJE ? ' coluna-hoje' : ''}`}
                      >
                        {bloco ? (
                          <div
                            className={`bloco${bloco.tipo === 'Revisão' ? ' revisao' : ''}${
                              bloco.concluido ? ' feito' : ''
                            }`}
                            style={{ animationDelay: `${(dia * 6 + linha) * 22}ms` }}
                            onClick={() => alternaBloco(bloco.id)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && alternaBloco(bloco.id)}
                          >
                            <strong>{porId[bloco.materiaId].nome}</strong>
                            <span>{bloco.tipo}</span>
                          </div>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------- matérias --------------------------- */}
        <section className="secao">
          <div className="titulo-secao">
            <div>
              <span className="etiqueta">Matérias</span>
              <h2 style={{ marginTop: 4 }}>Onde o semestre está</h2>
            </div>
            <p>
              O anel é o conteúdo coberto. O selo vem do seu acerto nos exercícios, não de como você
              se sente na matéria.
            </p>
          </div>

          <div className="materias">
            {MATERIAS.map((m, i) => (
              <div
                key={m.id}
                className={`materia revelar${materiaSel === m.id ? ' selecionada' : ''}`}
                style={{ animationDelay: `${i * 55}ms` }}
                onClick={() => setMateriaSel(materiaSel === m.id ? null : m.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setMateriaSel(materiaSel === m.id ? null : m.id)}
              >
                <Anel valor={m.progresso} atencao={m.dificuldade === 'dificil'} />
                <div className="materia-info">
                  <strong>{m.nome}</strong>
                  <span>
                    {m.horasSemana}h por semana · {m.acertos}% de acerto
                  </span>
                  <span
                    className={`selo ${
                      m.dificuldade === 'dificil'
                        ? 'dificil'
                        : m.dificuldade === 'tranquila'
                        ? 'tranquila'
                        : ''
                    }`}
                  >
                    {m.dificuldade === 'dificil'
                      ? 'Precisa de mais tempo'
                      : m.dificuldade === 'tranquila'
                      ? 'Bem encaminhada'
                      : 'Em ritmo normal'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --------------------- tarefas e progresso ---------------------- */}
        <section className="secao">
          <div className="duas-colunas">
            <div className="cartao">
              <div className="titulo-secao" style={{ marginBottom: 6 }}>
                <div>
                  <h2 style={{ fontSize: 17 }}>
                    Tarefas
                    {materiaSel ? ` · ${porId[materiaSel].nome}` : ''}
                  </h2>
                </div>
                <div className="filtros">
                  {(['todas', 'pendentes', 'feitas'] as const).map((f) => (
                    <button
                      key={f}
                      className={filtro === f ? 'ativo' : ''}
                      onClick={() => setFiltro(f)}
                    >
                      {f[0].toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <ul>
                {visiveis.map((t, i) => (
                  <li
                    key={t.id}
                    className={`tarefa${t.concluida ? ' feita' : ''}`}
                    style={{ animationDelay: `${i * 45}ms` }}
                  >
                    <button
                      className="caixa"
                      aria-label={t.concluida ? 'Desmarcar tarefa' : 'Marcar como concluída'}
                      onClick={() => alternaTarefa(t.id)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden>
                        <path d="M5 12.5 10 17.5 19 6.5" />
                      </svg>
                    </button>
                    <div className="tarefa-corpo">
                      <strong>{t.titulo}</strong>
                      <div className="tarefa-meta">
                        <span
                          className={`ponto${
                            porId[t.materiaId].dificuldade === 'dificil' ? ' terra' : ''
                          }`}
                        />
                        {porId[t.materiaId].nome}
                        <span>·</span>
                        {t.tipo}
                        <span>·</span>
                        <span className={`prazo${t.diasParaPrazo <= 0 ? ' perto' : ''}`}>
                          {t.diasParaPrazo < 0
                            ? 'entregue'
                            : t.diasParaPrazo === 0
                            ? 'vence hoje'
                            : `vence ${t.prazo}`}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
                {visiveis.length === 0 ? (
                  <li className="vazio">Nada por aqui com esse filtro.</li>
                ) : null}
              </ul>
            </div>

            <div style={{ display: 'grid', gap: 20 }}>
              <div className="cartao">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Grafico />
                  <h2 style={{ fontSize: 17, fontWeight: 600 }}>Horas por dia</h2>
                </div>
                <div className="barras">
                  {HORAS_SEMANA.map((h, i) => (
                    <div className="barra" key={i}>
                      <div className="barra-trilho">
                        <div
                          className={`barra-valor ${
                            i === HOJE ? 'hoje' : h >= META_DIARIA ? 'meta-batida' : 'abaixo'
                          }`}
                          style={{
                            height: `${Math.max(4, (h / maiorHora) * 100)}%`,
                            animationDelay: `${i * 70}ms`,
                          }}
                        >
                          <span>{h}h</span>
                        </div>
                      </div>
                      <em>{DIAS[i].curto}</em>
                    </div>
                  ))}
                </div>
                <p className="linha-meta">Meta diária de {META_DIARIA}h · 4 dias batidos de 7</p>
              </div>

              <div className="cartao">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <Alvo />
                  <h2 style={{ fontSize: 17, fontWeight: 600 }}>Metas do período</h2>
                </div>
                {METAS.map((m, i) => (
                  <div className="meta" key={m.id}>
                    <div className="meta-cabeca">
                      <strong>{m.titulo}</strong>
                      <span>
                        {m.feito}
                        {m.unidade} / {m.alvo}
                        {m.unidade}
                      </span>
                    </div>
                    <div className="meta-trilho">
                      <i
                        className={m.emDia ? '' : 'atrasada'}
                        style={{
                          width: `${Math.round((m.feito / m.alvo) * 100)}%`,
                          animationDelay: `${i * 90}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------- sugestões --------------------------- */}
        <section className="secao">
          <div className="titulo-secao">
            <div>
              <span className="etiqueta">Sugestões personalizadas</span>
              <h2 style={{ marginTop: 4 }}>O que a semana está pedindo</h2>
            </div>
            <p>
              Cada sugestão diz de onde veio. Sem isso vira palpite, e palpite o aluno ignora na
              segunda semana.
            </p>
          </div>

          <div className="sugestoes">
            {SUGESTOES.map((s, i) => (
              <article className="sugestao" key={s.id} style={{ animationDelay: `${i * 80}ms` }}>
                <span className={`sugestao-icone${s.acento ? ' terra' : ''}`}>
                  {s.acento ? <Alerta /> : <Raio />}
                </span>
                <strong>{s.titulo}</strong>
                <p>{s.texto}</p>
                <div className="porque">
                  <Livro tamanho={14} />
                  <span>
                    <b>{s.porque}:</b> {s.detalhe}
                  </span>
                </div>
                <button className="acao">
                  Aplicar no cronograma <Seta />
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* ------------------------------ rodapé ------------------------------ */}
      <footer className="rodape">
        <div className="casca rodape-interno">
          <span>© 2026 Trilha · plataforma de organização de estudos</span>
          <nav>
            <span>Matérias</span>
            <span>Cronograma</span>
            <span>Metas</span>
            <span>Ajuda</span>
          </nav>
        </div>
      </footer>
    </>
  )
}
