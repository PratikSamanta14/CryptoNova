import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  BarChart3, 
  Wallet, 
  Settings, 
  Menu,
  Bell
} from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="glass-card border-b border-card-border backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center crypto-glow">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold gradient-text">CryptoNova</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/dashboard">
              <Button 
                variant="ghost" 
                className={`${isActive('/dashboard') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <Link to="/predictions">
              <Button 
                variant="ghost" 
                className={`${isActive('/predictions') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Predictions
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button 
                variant="ghost" 
                className={`${isActive('/portfolio') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Wallet className="w-4 h-4 mr-2" />
                Portfolio
              </Button>
            </Link>
            <Link to="/settings">
              <Button 
                variant="ghost" 
                className={`${isActive('/settings') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-4 h-4" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-danger rounded-full"></div>
            </Button>
            <Link to="/login">
              <Button variant="outline" className="border-card-border hover:bg-card-secondary">
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-primary hover:bg-primary-dark crypto-glow">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-card-border animate-fade-in">
            <div className="flex flex-col space-y-2">
              <Link to="/dashboard">
                <Button 
                  variant="ghost" 
                  className={`w-full justify-start ${isActive('/dashboard') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
              <Link to="/predictions">
                <Button 
                  variant="ghost" 
                  className={`w-full justify-start ${isActive('/predictions') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Predictions
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button 
                  variant="ghost" 
                  className={`w-full justify-start ${isActive('/portfolio') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Portfolio
                </Button>
              </Link>
              <Link to="/settings">
                <Button 
                  variant="ghost" 
                  className={`w-full justify-start ${isActive('/settings') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </Link>
              <div className="flex space-x-2 pt-2">
                <Link to="/login" className="flex-1">
                  <Button variant="outline" className="w-full border-card-border">
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup" className="flex-1">
                  <Button className="w-full bg-primary hover:bg-primary-dark">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;