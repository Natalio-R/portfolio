import React from 'react'
import { Link } from 'react-feather';

const About = () => {
  return (
    <section className='section__container' data-aos="fade-up">
        <div className="container__grid">
            <div className="grid__section">
                <h2 className="section__name">/sobre-mi</h2>
            </div>
            <div className="grid__content">
                <p className="content__text">¡Hola! Soy <strong>Natalio Rabasco</strong>, <span className="programming">Desarrollador Web</span> y <span className='design'>Diseñador Gráfico</span> con más de 5 años de experiencia creando soluciones digitales eficaces y atractivas.</p>
                <p className="content__text">Combino una sólida base técnica en frontend y algo de backend —con tecnologías como React, Next.js y WordPress— con una marcada sensibilidad por el diseño de interfaces y la identidad visual. Me apasiona transformar ideas complejas en experiencias web intuitivas, funcionales y orientadas a resultados, cuidando cada detalle desde la conceptualización hasta su puesta en marcha.</p>
                {/* <p className="content__text">Si tienes algún proyecto en mente o quieres aprender algo nuevo, contacta conmigo o sígueme en mis redes sociales.</p> */}
            </div>
        </div>
    </section>
  )
}

export default About