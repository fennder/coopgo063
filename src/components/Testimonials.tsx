import React from 'react';
import { Star, Quote } from 'lucide-react';
import ironImg from '../assets/images/iron_milhomem_1791655360983.webp';

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Iron Milhomem',
      role: 'Motorista Cooperado',
      content: 'A cooperativa já era um sonho antigo. Sabíamos que, com boa gestão e união, daria certo. Hoje, realizamos isso juntos com a COOP63: temos independência, voz ativa e fugimos de plataformas que não nos respeitam. Como cooperados, somos donos do nosso negócio, participamos das decisões e dividimos os resultados. Estamos construindo algo que é verdadeiramente nosso.',
      rating: 5,
      image: ironImg
    },
    {
      id: 2,
      name: 'Sarah Leão',
      role: 'Passageira Frequente',
      content: 'Gente, todos os dias tenho andado com vocês. Antes, eu só andava em outros aplicativos, agora, só de Coop63. Motoristas educados, carros muito limpos e conservados (ao contrário da grande maioria dos carros dos concorrentes), ar condicionado sempre ligado (diferente dos outros que mat@m a gente de calor com o vidro aberto)... Enfim, uma ótima experiência. Espero que continuem assim! 😌. Parabéns e sucesso!',
      rating: 5,
      image: '/assets/aistudio/PAssageiraCoop63semfundo_69a41801.png'
    },
    {
      id: 3,
      name: 'Mario Luiz Gemelli',
      role: 'Passageiro',
      content: 'Que aplicativo incrível! 🚗✨ Carros sempre limpos e impecáveis, motoristas bem preparados e atendimento de excelência. Segurança, conforto e profissionalismo em cada viagem! Parabéns por oferecer um serviço que realmente faz a diferença! 👏🏆',
      rating: 5,
      image: '/assets/aistudio/mariogemelli_7396f20f.jpg'
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-navy/5 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-4">
            O que dizem sobre nós
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Histórias de quem faz a mobilidade acontecer com a Coop63.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 relative flex flex-col">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-green/20" />
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 relative z-10 flex-grow">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="w-14 h-14 rounded-full object-cover object-top bg-brand-green/10 border-2 border-brand-green shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-brand-navy">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
