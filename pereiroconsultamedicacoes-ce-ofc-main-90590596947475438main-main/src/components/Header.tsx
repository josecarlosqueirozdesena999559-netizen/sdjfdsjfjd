import { LogOut, Home, Settings, Pill } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';
import logoPereiro from '@/assets/logo-pereiro.png';
import { useIsMobile } from '@/hooks/use-mobile';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useIsMobile();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isHomePage = location.pathname === '/';
  const isDashboardPage = location.pathname === '/dashboard';
  const isAutoCustoPage = location.pathname === '/medicacoes-auto-custo';

  // Lógica de exibição dos botões:
  // 1. Botão Início: Aparece em qualquer lugar, exceto na Home.
  const showHomeButton = !isHomePage;
  // 2. Botão Medicações Auto Custo: Aparece APENAS na Home.
  const showAutoCustoButton = isHomePage;
  // 3. Botão Dashboard: Aparece se estiver autenticado E não estiver na página do Dashboard.
  const showDashboardButton = isAuthenticated && !isDashboardPage;
  // 4. Botão Entrar/Sair: Sempre aparece.

  return (
    <header className="bg-white border-b-2 border-primary shadow-lg">
      {/* Logo Section */}
      <div className="bg-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <img 
              src={logoPereiro} 
              alt="Prefeitura Municipal de Pereiro" 
              className="h-12 sm:h-16 md:h-20 w-auto drop-shadow-md"
            />
          </div>
        </div>
      </div>
      
      {/* Navigation Section */}
      <div className="bg-gradient-to-r from-primary to-[hsl(120_75%_25%)] text-primary-foreground">
        <div className="container mx-auto px-3 py-2">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0">
            <div className="flex items-center space-x-3 text-center sm:text-left">
              <div>
                <h1 className="text-sm sm:text-base md:text-lg font-bold">ConsultMed</h1>
                <p className="text-[0.6rem] sm:text-xs opacity-90">
                  Consulta de Medicamentos Prefeitura Municipal de Pereiro
                </p>
              </div>
            </div>
            
            <nav className="flex items-center flex-wrap justify-center gap-1">
              {/* Botão Início */}
              {showHomeButton && (
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/')}
                  className="bg-white text-primary hover:bg-white/90 text-[0.6rem] sm:text-xs px-2 h-7 sm:h-8"
                >
                  <Home className="h-3 w-3 mr-1" />
                  <span className={isMobile ? "hidden" : "hidden sm:inline"}>Início</span>
                </Button>
              )}
              
              {/* Botão Medicações Auto Custo */}
              {showAutoCustoButton && (
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/medicacoes-auto-custo')}
                  className="bg-white text-primary hover:bg-white/90 text-[0.6rem] sm:text-xs px-2 h-7 sm:h-8"
                >
                  <Pill className="h-3 w-3 mr-1" />
                  <span className={isMobile ? "hidden" : "hidden sm:inline"}>Med. Alto Custo</span>
                </Button>
              )}
              
              {/* Botão Dashboard (Aparece se logado e não estiver no dashboard) */}
              {showDashboardButton && (
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/dashboard')}
                  className="bg-white text-primary hover:bg-white/90 text-[0.6rem] sm:text-xs px-2 h-7 sm:h-8"
                >
                  <Settings className="h-3 w-3 mr-1" />
                  <span className={isMobile ? "hidden" : "hidden sm:inline"}>Dashboard</span>
                </Button>
              )}
              
              {/* Botão Entrar / Sair */}
              {isAuthenticated ? (
                <Button 
                  variant="ghost" 
                  onClick={handleLogout}
                  className="bg-white text-primary hover:bg-white/90 text-[0.6rem] sm:text-xs px-2 h-7 sm:h-8"
                >
                  <LogOut className="h-3 w-3 mr-1" />
                  <span className={isMobile ? "hidden" : "hidden sm:inline"}>Sair</span>
                </Button>
              ) : (
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/login')}
                  className="bg-white text-primary hover:bg-white/90 text-[0.6rem] sm:text-xs px-2 h-7 sm:h-8"
                >
                  <span className={isMobile ? "hidden" : "hidden sm:inline"}>Entrar</span>
                  <span className={isMobile ? "inline sm:hidden" : "hidden"}>Login</span>
                </Button>
              )}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;