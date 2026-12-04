import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import { faqs } from '../data/faqs'
import Icon from '../components/Icon'
export default function FAQ() {
  return <>
    <PageIntro eyebrow="DÚVIDAS FREQUENTES" title="Pode perguntar. A gente ajuda.">Reunimos algumas perguntas comuns para facilitar sua experiência com a Carisma.</PageIntro>
    <section className="section"><div className="container faq-layout"><div><p className="eyebrow">PERGUNTAS FREQUENTES</p><h2>As respostas que você procura.</h2><p className="section-lead">As informações comerciais devem ser confirmadas diretamente com a loja antes da publicação definitiva.</p><div className="faq-items">{faqs.map((faq, i)=><details className="faq-item" key={faq.question} open={i===0}><summary>{faq.question}<Icon name="chevron" size={21}/></summary><p>{faq.answer}</p></details>)}</div></div><aside className="faq-aside"><div className="faq-aside-icon"><Icon name="message" size={28}/></div><h3>Não encontrou sua resposta?</h3><p>Nossa equipe pode ajudar você a encontrar as informações que precisa.</p><Link to="/contato" className="btn btn-primary btn-wide">Entre em contato <Icon name="arrow" size={18}/></Link></aside></div></section>
  </>
}
