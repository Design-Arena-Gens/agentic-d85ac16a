import styles from "./page.module.css";

export default function Home() {
  const faqItems = [
    {
      question: "Preciso saber me maquiar?",
      answer:
        "Não. O guia é para iniciantes e mulheres comuns, sem experiência.",
    },
    {
      question: "Funciona pra quem tem pouco tempo?",
      answer: "Sim. O método foi feito para quem tem 10 minutos ou menos.",
    },
    {
      question: "Preciso comprar maquiagem cara?",
      answer:
        "Não. Inclusive indicamos produtos baratos e fáceis de encontrar.",
    },
    {
      question: "Como vou acessar o conteúdo?",
      answer: "Após o pagamento, você recebe o acesso por e-mail.",
    },
    {
      question: "O acesso expira?",
      answer: "Não. O acesso é vitalício.",
    },
  ];

  return (
    <div className={styles.wrapper}>
      <main className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>🌸 Guia da Beleza Express</span>
            <h1>Make perfeita em 10 minutos — sem produtos caros</h1>
            <p>
              Um passo a passo simples pra você se sentir arrumada, confiante e
              bonita no dia a dia — mesmo sem tempo.
            </p>
            <ul className={styles.heroHighlights}>
              <li>👉 Acesso imediato</li>
              <li>👉 Método rápido</li>
              <li>👉 Beleza natural</li>
            </ul>
            <a className={styles.ctaPrimary} href="#checkout">
              🔘 Quero meu acesso agora
            </a>
          </div>
          <div className={styles.heroCard}>
            <p className={styles.heroTitle}>💄 Para quem é esse guia?</p>
            <p className={styles.heroDescription}>
              Você não precisa de horas na frente do espelho, maquiagem cara ou
              técnicas complicadas. Só de um método simples, feito pra rotina
              real.
            </p>
            <ul>
              <li>Mulheres com pouco tempo</li>
              <li>Quem quer uma make leve e natural</li>
              <li>Quem se sente insegura com maquiagem</li>
              <li>Quem já gastou com produtos que não funcionam</li>
            </ul>
            <p className={styles.heroFooter}>
              ✨ Em 10 minutos, você sai pronta pra qualquer situação.
            </p>
          </div>
        </header>

        <section className={styles.section}>
          <h2>📦 O que você recebe</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>✔️ Portal Interativo Guia da Beleza Express</h3>
              <ul>
                <li>Vídeos curtos e objetivos</li>
                <li>Passo a passo simples</li>
                <li>Acesso pelo celular ou computador</li>
              </ul>
            </div>
            <div className={styles.card}>
              <h3>✔️ Conteúdo prático para o dia a dia</h3>
              <ul>
                <li>Aulas rápidas sem enrolação</li>
                <li>Demonstrações claras e fáceis de copiar</li>
                <li>Acesso quando e onde quiser</li>
              </ul>
            </div>
            <div className={styles.card}>
              <h3>🔓 Acesso vitalício</h3>
              <p>
                Você garante o guia uma vez e pode voltar sempre que precisar
                revisar.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.sectionAlt}>
          <div className={styles.sectionContent}>
            <h2>🌷 Benefícios reais (o que muda na sua rotina)</h2>
            <div className={styles.benefits}>
              <ul>
                <li>💖 Se sentir bonita sem exagero</li>
                <li>⏱️ Economizar tempo todos os dias</li>
                <li>💸 Parar de gastar dinheiro à toa</li>
              </ul>
              <ul>
                <li>🪞 Olhar no espelho e gostar do que vê</li>
                <li>✨ Make leve que combina com qualquer lugar</li>
              </ul>
            </div>
            <p className={styles.note}>
              Não é sobre virar maquiadora. É sobre se sentir bem do seu jeito.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2>🎁 Bônus exclusivos</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>🎁 Bônus 1 — Ouro de Farmácia (PDF)</h3>
              <p>
                Lista de produtos baratinhos (até R$30) que substituem marcas
                caras.
              </p>
            </div>
            <div className={styles.card}>
              <h3>🎁 Bônus 2 — Skincare de 2 Minutos</h3>
              <p>
                Checklist simples pra preparar a pele e evitar make craquelada.
              </p>
            </div>
            <div className={styles.card}>
              <h3>🎁 Bônus 3 — Acesso Vitalício</h3>
              <p>
                Você paga uma vez e pode voltar sempre que quiser. Atualizações
                incluídas.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.sectionAlt}>
          <div className={styles.sectionContent}>
            <h2>👀 Prévia do conteúdo</h2>
            <ul className={styles.previewList}>
              <li>✔️ Como fazer uma pele bonita em 5 minutos</li>
              <li>✔️ O truque do olhar marcante sem usar 10 pincéis</li>
              <li>✔️ Make rápida para trabalho, sair ou dia a dia</li>
              <li>✔️ O que levar na bolsa pra retocar em segundos</li>
            </ul>
            <p className={styles.note}>📱 Tudo direto ao ponto, sem enrolação.</p>
          </div>
        </section>

        <section id="checkout" className={styles.offerSection}>
          <div className={styles.offerCard}>
            <h2>💳 Card de oferta (ancoragem)</h2>
            <p className={styles.offerContext}>
              Um curso presencial de automaquiagem pode custar R$ 200 a R$ 300 e
              você ainda precisa lembrar de tudo depois.
            </p>
            <div className={styles.priceBox}>
              <p>💖 Hoje o Guia da Beleza Express está disponível por:</p>
              <strong>R$ 47,00</strong>
              <span>ou até 5x no cartão</span>
            </div>
            <ul className={styles.offerBenefits}>
              <li>🔐 Pagamento 100% seguro</li>
              <li>📩 Acesso enviado por e-mail imediatamente</li>
            </ul>
            <a className={styles.ctaPrimary} href="https://checkout.exemplo.com">
              🔘 Quero meu acesso agora
            </a>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionContent}>
            <h2>🛡️ Garantia — risco zero</h2>
            <p className={styles.textBlock}>
              Você tem 7 dias de garantia. Se por qualquer motivo achar que não
              é pra você, é só pedir o reembolso dentro desse prazo.
            </p>
            <p className={styles.textBlock}>Sem perguntas. Sem complicação.</p>
          </div>
        </section>

        <section className={styles.sectionAlt}>
          <div className={styles.sectionContent}>
            <h2>❓ FAQ — perguntas frequentes</h2>
            <div className={styles.faq}>
              {faqItems.map((item) => (
                <div key={item.question} className={styles.faqItem}>
                  <p className={styles.faqQuestion}>❔ {item.question}</p>
                  <p className={styles.faqAnswer}>{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionContent}>
            <h2>🌸 Final (fechamento emocional)</h2>
            <p className={styles.textBlock}>
              Posso estar errada, mas quase toda mulher já saiu de casa achando
              que a maquiagem não ficou boa.
            </p>
            <p className={styles.textBlock}>
              Eu achava que precisava de mais tempo e produto caro. Era só falta
              de um passo a passo simples.
            </p>
            <p className={styles.textBlock}>
              Hoje faço uma make rápida, leve e bonita — só pra me sentir
              arrumada no dia a dia.
            </p>
            <p className={styles.textBlock}>
              Se isso faz sentido pra você, o guia também vai fazer 💖
            </p>
            <a className={styles.ctaPrimary} href="https://checkout.exemplo.com">
              🔘 Quero meu acesso por R$ 47
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
