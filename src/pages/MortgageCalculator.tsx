import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MortgageCalculatorWidget } from "@/components/MortgageCalculatorWidget";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Calculator, FileText, Clock, Shield } from "lucide-react";

const MortgageCalculator = () => {
  const steps = [
    {
      number: "1",
      title: "Share a few details",
      description: "Tell us about your income, credit, and home goals—it takes as little as 3 minutes and won't affect your credit score.",
      icon: <FileText className="h-6 w-6" />
    },
    {
      number: "2", 
      title: "See your homebuying budget",
      description: "In minutes, we'll show you exactly how much you can get pre-approved for—so you know your price range before you shop.",
      icon: <Calculator className="h-6 w-6" />
    },
    {
      number: "3",
      title: "Get your pre-approval letter", 
      description: "Download your letter instantly and start touring homes with confidence (and a stronger offer in hand).",
      icon: <Shield className="h-6 w-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-12 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Estimate your monthly mortgage payments
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Use our free mortgage calculator to get an accurate estimate of your monthly mortgage payments and see how different factors affect your payment.
            </p>
          </div>

          {/* Calculator Widget */}
          <MortgageCalculatorWidget />
        </div>
      </section>

      {/* Pre-approval Steps */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Simple steps to get pre-approved
            </h2>
            <p className="text-lg text-muted-foreground">
              Get your pre-approval letter in minutes, not weeks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <Card key={index} className="p-8 text-center border-0 shadow-card relative">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {step.number}
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-better-teal/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Check your homebuying power
          </h2>
          <p className="text-lg text-muted-foreground mb-4">
            See what I qualify for
          </p>
          <p className="text-sm text-muted-foreground mb-8 flex items-center justify-center gap-2">
            <Clock className="h-4 w-4" />
            ...in as little as 3 minutes – no credit impact
          </p>
          <Link to="/start">
            <Button variant="cta" size="xl">
              Get pre-approved now
            </Button>
          </Link>
        </div>
      </section>

      {/* Educational Content */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Mortgage Calculator with PMI & Taxes
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6">
                Understanding Your Monthly Payment
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A mortgage calculator for home loans can show your true monthly housing costs before you commit to a home loan. Home shoppers balance a lot of numbers: home prices, loan sizes, down payments, interest rates, property tax rates, mortgage insurance premiums, and so on.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our calculator takes all these factors into account to give you the most accurate estimate possible. This helps you understand exactly what you'll be paying each month and plan your budget accordingly.
              </p>
              <Link to="/about-us">
                <Button variant="outline">
                  Learn more about Better
                </Button>
              </Link>
            </div>
            
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-better-teal/5 border-0">
              <h4 className="text-xl font-semibold mb-6">What affects your payment?</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-medium">Home Price</div>
                    <div className="text-sm text-muted-foreground">The total cost of the home you're buying</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-medium">Down Payment</div>
                    <div className="text-sm text-muted-foreground">More down payment means lower monthly payments</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-medium">Interest Rate</div>
                    <div className="text-sm text-muted-foreground">Lower rates mean significant savings over time</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-medium">Loan Term</div>
                    <div className="text-sm text-muted-foreground">15 vs 30 year loans have different monthly payments</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MortgageCalculator;