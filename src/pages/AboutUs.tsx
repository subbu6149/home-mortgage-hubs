import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Users, Target, Zap, Calendar, Play } from "lucide-react";

const AboutUs = () => {
  const timeline = [
    {
      year: "2014",
      title: "Company Founded",
      description: "After Vishal Garg's first attempt to purchase his own dream home, he quickly realized that the homebuying process is unnecessarily broken. This inspired him to found a technology-first company led by engineers and data experts."
    },
    {
      year: "2015",
      title: "First Online Mortgage",
      description: "Better Mortgage funds its first mortgage loan entirely online (without a single phone call!)."
    },
    {
      year: "2016",
      title: "Rapid Growth",
      description: "Better expands its technology platform and begins scaling operations to serve more customers nationwide."
    },
    {
      year: "2017",
      title: "Series A Funding",
      description: "Raised significant funding to continue building innovative technology for the mortgage industry."
    },
    {
      year: "2020",
      title: "Digital Transformation",
      description: "Better leads the industry in digital mortgage solutions, processing billions in loans entirely online."
    },
    {
      year: "2024",
      title: "AI-Powered Future",
      description: "Better launches the first AI-powered mortgage platform, revolutionizing the home financing experience."
    }
  ];

  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Mission-Driven",
      description: "We're making homeownership simpler, faster, and more accessible for all Americans."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Technology-First",
      description: "Using cutting-edge AI and automation to eliminate inefficiencies in the mortgage process."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Customer-Focused",
      description: "Every decision we make is centered around making the customer experience better."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our mission
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed">
              We're making homeownership simpler, faster — and most importantly, more accessible for all Americans.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                The status quo is broken
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                The traditional processes around homeownership are opaque and stressful. Fees aren't transparent and some are simply outrageous in size. Traditional mortgage lending is rife with unnecessary fees and slow, painful processes. It's a system set up to benefit insiders — not you.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Better.com CEO, Vishal Garg, set out to change that.
              </p>
              <Button variant="outline" className="group">
                Read Vishal's story
                <Play className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div className="relative">
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-better-teal/5 border-0 shadow-card">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Customer-First Approach</h3>
                  <p className="text-muted-foreground">
                    Every feature we build is designed with our customers' best interests in mind, not industry insiders.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How We're Changing Things */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              How we're changing things
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Homeownership is a huge part of our economy. Housing overall is a $33 trillion business, and mortgages account for $15 trillion. Yet home finance operates in the same way it has for decades — through opaque systems and expensive intermediaries whose interests are misaligned with consumers'.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {values.map((value, index) => (
              <Card key={index} className="p-8 text-center border-0 bg-background hover:shadow-card transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <p className="text-lg font-medium mb-8">
              That's why Better.com is redefining the homeownership process from the ground up. We're using technology to make it faster and more efficient, and humans to help make it friendly and enjoyable.
            </p>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Company timeline
            </h2>
            <p className="text-lg text-muted-foreground">
              Our journey to revolutionize the mortgage industry
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className="relative flex items-start gap-8">
                  {/* Timeline dot */}
                  <div className="hidden md:flex w-16 h-16 bg-primary rounded-full items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                    <Calendar className="h-6 w-6" />
                  </div>
                  
                  <Card className="flex-1 p-8 border-0 shadow-card">
                    <Badge variant="secondary" className="mb-4">{item.year}</Badge>
                    <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-better-teal/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to experience the future of mortgages?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join hundreds of thousands of customers who chose a better way to get a home loan.
          </p>
          <Link to="/start">
            <Button variant="cta" size="xl">
              Start your application
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;