import { useState } from 'react'
import { Search, Star, Clock, User, Menu, X, Filter, Heart, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import logoImg from './assets/talentobr_logo.png'
import heroBg from './assets/talentobr_hero_bg.png'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Mock data para os serviços
  const featuredServices = [
    {
      id: 1,
      title: "Eu vou criar um logo profissional para sua empresa",
      freelancer: "Ana Silva",
      price: 45,
      rating: 4.9,
      reviews: 127,
      deliveryTime: "2 dias",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=300&h=200&fit=crop",
      category: "Design"
    },
    {
      id: 2,
      title: "Eu vou desenvolver seu site responsivo",
      freelancer: "Carlos Santos",
      price: 150,
      rating: 5.0,
      reviews: 89,
      deliveryTime: "5 dias",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
      category: "Programação"
    },
    {
      id: 3,
      title: "Eu vou criar conteúdo para suas redes sociais",
      freelancer: "Maria Oliveira",
      price: 35,
      rating: 4.8,
      reviews: 203,
      deliveryTime: "1 dia",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop",
      category: "Marketing"
    },
    {
      id: 4,
      title: "Eu vou gravar locução profissional",
      freelancer: "João Pereira",
      price: 60,
      rating: 4.9,
      reviews: 156,
      deliveryTime: "3 dias",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&h=200&fit=crop",
      category: "Áudio"
    },
    {
      id: 5,
      title: "Eu vou editar seus vídeos profissionalmente",
      freelancer: "Lucia Costa",
      price: 80,
      rating: 4.7,
      reviews: 94,
      deliveryTime: "4 dias",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=300&h=200&fit=crop",
      category: "Vídeo"
    },
    {
      id: 6,
      title: "Eu vou traduzir textos para inglês/espanhol",
      freelancer: "Pedro Lima",
      price: 25,
      rating: 4.8,
      reviews: 178,
      deliveryTime: "2 dias",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&h=200&fit=crop",
      category: "Tradução"
    }
  ]

  const categories = [
    "Design", "Programação", "Marketing", "Redação", "Vídeo", "Áudio", "Tradução", "Consultoria"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <img src={logoImg} alt="TalentoBR" className="h-8 w-auto" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">Categorias</a>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">Como Funciona</a>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">Vender Serviços</a>
            </nav>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" className="text-slate-700 hover:text-blue-600">
                Entrar
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Criar Conta
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-blue-100">
            <div className="px-4 py-4 space-y-4">
              <a href="#" className="block text-slate-700 hover:text-blue-600">Categorias</a>
              <a href="#" className="block text-slate-700 hover:text-blue-600">Como Funciona</a>
              <a href="#" className="block text-slate-700 hover:text-blue-600">Vender Serviços</a>
              <div className="flex flex-col space-y-2 pt-4 border-t border-slate-200">
                <Button variant="ghost" className="justify-start">Entrar</Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">Criar Conta</Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section 
        className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Conectando Talentos,<br />
            <span className="text-orange-400">Criando Oportunidades</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Encontre freelancers brasileiros especializados para transformar suas ideias em realidade
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="O que você precisa hoje?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-4 text-lg bg-white/90 backdrop-blur-sm border-0 rounded-full shadow-lg"
              />
              <Button 
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8"
              >
                Buscar
              </Button>
            </div>
          </div>

          {/* Popular Categories */}
          <div className="mt-8">
            <p className="text-blue-200 mb-4">Categorias populares:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.slice(0, 6).map((category) => (
                <Badge 
                  key={category} 
                  variant="secondary" 
                  className="bg-white/20 text-white hover:bg-white/30 cursor-pointer transition-colors"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800">Serviços em Destaque</h2>
            <Button variant="outline" className="hidden sm:flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-md hover:-translate-y-1">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Button size="sm" variant="ghost" className="bg-white/80 hover:bg-white text-slate-700 rounded-full p-2">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <Badge className="absolute top-3 left-3 bg-blue-600 text-white">
                    {service.category}
                  </Badge>
                </div>
                
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <User className="h-4 w-4" />
                    <span>{service.freelancer}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-sm">{service.rating}</span>
                      <span className="text-slate-500 text-sm">({service.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-600">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{service.deliveryTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-slate-800">
                      R$ {service.price}
                    </div>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                      Ver Detalhes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-blue-200">Freelancers Ativos</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200K+</div>
              <div className="text-blue-200">Projetos Concluídos</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9</div>
              <div className="text-blue-200">Avaliação Média</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24h</div>
              <div className="text-blue-200">Suporte</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            Pronto para começar seu próximo projeto?
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Junte-se a milhares de empresas que confiam na TalentoBR para encontrar os melhores profissionais
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
              Encontrar Freelancers
            </Button>
            <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3">
              Vender Meus Serviços
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <img src={logoImg} alt="TalentoBR" className="h-8 w-auto mb-4 brightness-0 invert" />
              <p className="text-slate-400 mb-4">
                Conectando talentos brasileiros com oportunidades únicas.
              </p>
              <div className="flex space-x-4">
                <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white p-2">
                  <MessageCircle className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Para Clientes</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Como Funciona</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Encontrar Freelancers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Categorias</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Suporte</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Para Freelancers</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Vender Serviços</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Dicas de Sucesso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Centro de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 TalentoBR. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

