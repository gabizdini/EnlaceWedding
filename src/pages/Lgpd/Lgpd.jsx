import { Link } from 'react-router-dom'
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import CTA from '../../components/CTA/CTA'
import './Lgpd.css'

const responsaveis = [
  { papel: 'Controlador', nome: 'Laurene', cargo: 'Diretora/CEO', desc: 'Representa a Enlace Wedding e define as finalidades e os meios do tratamento dos dados pessoais.' },
  { papel: 'Encarregada (DPO)', nome: 'Melissa Graciano Ferreira', cargo: 'Qualidade (QA) e Suporte', desc: 'Canal de comunicação entre a empresa, os titulares e a ANPD.' },
  { papel: 'Desenvolvimento', nome: 'Gabrieli', cargo: 'Desenvolvedora + UX/UI', desc: 'Implementa e mantém os recursos técnicos de segurança.' },
  { papel: 'Administrativo', nome: 'Joice', cargo: 'Gerente de Projetos', desc: 'Acompanha os procedimentos internos e garante que os colaboradores sigam as orientações.' },
  { papel: 'Operadores', nome: 'Prestadores contratados', desc: 'Tratam dados em nome da empresa, seguindo suas instruções.' },
]

const etapas = [
  {
    titulo: 'Levantamento dos dados',
    texto: 'Identificamos os dados coletados de noivos e fornecedores: nome, CPF (quando necessário), telefone, e-mail, dados de cadastro, data e local do casamento, preferências, orçamento e dados comerciais. Dados sensíveis não fazem parte do funcionamento habitual da plataforma.',
  },
  {
    titulo: 'Finalidades e bases legais',
    texto: 'Cada tratamento tem uma finalidade e uma hipótese legal (arts. 7º e 11 da LGPD): execução de contrato, obrigação legal, legítimo interesse avaliado ou consentimento do titular.',
  },
  {
    titulo: 'Coleta transparente',
    texto: 'A coleta acontece nos formulários de cadastro, contato e uso dos recursos do site, sempre com aviso de privacidade antes. Quando depende de consentimento, o usuário escolhe livremente.',
  },
  {
    titulo: 'Armazenamento e proteção',
    texto: 'Controle de acesso por usuário e senha, senhas guardadas com hash, HTTPS, cópias de segurança, acesso restrito por função e monitoramento de vulnerabilidades.',
  },
  {
    titulo: 'Compartilhamento',
    texto: 'Só quando necessário para o serviço ou autorizado por lei — por exemplo, enviar o contato do noivo ao fornecedor que ele escolheu. Parceiros usam os dados apenas para as finalidades autorizadas.',
  },
  {
    titulo: 'Direitos dos titulares',
    texto: 'Um canal de atendimento recebe as solicitações, acompanhadas pela Encarregada de Dados até a conclusão.',
  },
  {
    titulo: 'Retenção e exclusão',
    texto: 'Dados que deixam de ser necessários são eliminados ou anonimizados, incluindo cópias de segurança e sistemas dos operadores, salvo quando a lei exigir a conservação.',
  },
  {
    titulo: 'Gestão de incidentes',
    texto: 'Em caso de vazamento ou acesso indevido, seguimos um roteiro definido de resposta, descrito abaixo.',
  },
]

const direitos = [
  'Confirmação da existência de tratamento',
  'Acesso aos dados pessoais',
  'Correção de informações',
  'Anonimização, bloqueio ou eliminação',
  'Informações sobre compartilhamento',
  'Portabilidade dos dados',
  'Revogação do consentimento',
  'Eliminação de dados tratados com consentimento',
]

const incidente = [
  'Identificar e registrar o incidente',
  'Investigar a origem e os dados afetados',
  'Conter o problema e reduzir danos',
  'Avaliar riscos para os titulares',
  'Comunicar à ANPD e aos titulares, quando houver risco relevante',
  'Aplicar medidas corretivas',
]

function Lgpd() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="page-hero-badge">Proteção de dados</span>
          <h1>Processo de implantação da LGPD</h1>
          <p>
            Como a Enlace Wedding coleta, usa, armazena, compartilha e exclui dados pessoais, de
            acordo com a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados).
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            subtitle="Quem cuida"
            title="Responsáveis pelo processo"
          />
          <div className="lgpd-roles">
            {responsaveis.map((r) => (
              <article key={r.papel} className="lgpd-role">
                <span className="lgpd-tag">{r.papel}</span>
                <h3>{r.nome}</h3>
                {r.cargo && <p className="lgpd-role-cargo">{r.cargo}</p>}
                <p>{r.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            subtitle="Passo a passo"
            title="Etapas da implantação"
            description="Oito etapas que acompanham o dado desde a coleta até a exclusão."
          />
          <ol className="lgpd-steps">
            {etapas.map((e, i) => (
              <li key={e.titulo} className="lgpd-step">
                <span className="lgpd-step-number">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{e.titulo}</h3>
                  <p>{e.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container lgpd-two-cols">
          <article className="lgpd-box">
            <h3>Seus direitos como titular</h3>
            <ul className="lgpd-list">
              {direitos.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <p className="lgpd-note">
              Para fazer uma solicitação, use a página{' '}
              <Link to="/contato" className="lgpd-link">Contato</Link> e indique que o assunto é
              proteção de dados. A Encarregada Melissa Graciano Ferreira acompanha cada pedido.
            </p>
          </article>

          <article className="lgpd-box">
            <h3>Se houver um incidente</h3>
            <ol className="lgpd-list lgpd-list-numbered">
              {incidente.map((p) => <li key={p}>{p}</li>)}
            </ol>
            <p className="lgpd-note">
              A Encarregada de Dados acompanha o processo e documenta as providências adotadas.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container lgpd-two-cols">
          <article className="lgpd-box">
            <h3>Capacitação da equipe</h3>
            <p>
              Os colaboradores recebem orientações sobre confidencialidade, controle de acesso,
              prevenção de vazamentos, uso adequado dos sistemas e atendimento aos titulares.
            </p>
          </article>
          <article className="lgpd-box">
            <h3>Monitoramento contínuo</h3>
            <p>
              A implantação não termina com a Política de Privacidade: os procedimentos são revisados
              periodicamente e reavaliados sempre que mudam funcionalidades, dados coletados ou
              parceiros.
            </p>
          </article>
        </div>
      </section>

      <CTA
        title="Dúvidas sobre seus dados?"
        description="Fale com a nossa Encarregada de Proteção de Dados."
        buttonText="Fale conosco"
        buttonTo="/contato"
      />
    </>
  )
}

export default Lgpd
