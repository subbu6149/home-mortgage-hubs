import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-subtle">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-8xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-bold mb-4">Page not found</h2>
          <p className="text-muted-foreground mb-8">
            Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
          </p>
        </div>
        
        <div className="space-y-4">
          <Link to="/">
            <Button variant="cta" className="w-full">
              <Home className="h-4 w-4 mr-2" />
              Return to Home
            </Button>
          </Link>
          
          <div className="text-sm text-muted-foreground">
            <p>Need help? Visit our <Link to="/about-us" className="text-primary hover:underline">About page</Link> or use our <Link to="/mortgage-calculator" className="text-primary hover:underline">Mortgage Calculator</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
