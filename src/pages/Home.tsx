import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Clock, Shield, Zap, Star, ArrowRight } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Lightning-fast process",
      description: "Get pre-approved in as little as 3 minutes with our AI-powered technology."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Lower rates",
      description: "Our technology unlocks better rates and higher chances of approval."
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "One Day Mortgage",
      description: "From locked rate to Commitment Letter in a single day."
    }
  ];

  const testimonials = [
    {
      name: "Amanda",
      rating: 5,
      text: "The process was incredibly smooth and fast. Better made buying our first home stress-free!"
    },
    {
      name: "Paul",
      rating: 5,
      text: "I saved thousands with Better's low rates. The team was helpful throughout the entire process."
    },
    {
      name: "Tiara",
      rating: 5,
      text: "Better's technology is amazing. Got pre-approved in minutes, not weeks!"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-better-green/5 via-better-teal/5 to-better-emerald/5 py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              The first{" "}
              <span className="gradient-text">AI-powered</span>{" "}
              Mortgage
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Our tech unlocks lower rates, higher chances of approval, and a lightning‑fast process from approval to closing. Over $100 billion funded.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link to="/start">
                <Button variant="hero" size="xl" className="w-full sm:w-auto">
                  Start my pre-approval
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>3 min | No hard credit check</span>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">$100B</div>
                <div className="text-sm text-muted-foreground">Home loans funded</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">400K+</div>
                <div className="text-sm text-muted-foreground">Happy customers</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm font-medium">4.4 out of 5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Cards Animation */}
        <div className="absolute top-1/2 right-8 hidden lg:block animate-pulse">
          <Card className="p-4 bg-background/95 backdrop-blur-sm shadow-card max-w-xs">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-better-green rounded-full"></div>
              <span className="text-sm font-medium">Congrats, you're pre-approved</span>
            </div>
            <div className="text-xs text-muted-foreground">for a loan up to</div>
            <div className="text-lg font-bold text-better-green">$450,000</div>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Find out why we're better.
            </h2>
            <Link to="/about-us" className="text-primary hover:underline font-medium">
              See all our stories
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-card transition-shadow border-0 bg-background">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Excellent</Badge>
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="font-semibold">4.4 out of 5</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 border-0 shadow-card">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                <p className="font-medium">— {testimonial.name}</p>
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
          <p className="text-lg text-muted-foreground mb-8">
            ...in as little as 3 minutes – no credit impact
          </p>
          <Link to="/start">
            <Button variant="cta" size="xl">
              See what I qualify for
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;