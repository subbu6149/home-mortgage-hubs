import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Home, RefreshCw, Banknote, ArrowRight, Star, Shield, Clock } from "lucide-react";

const Start = () => {
  const [selectedOption, setSelectedOption] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    zipCode: "",
    creditScore: "",
    income: "",
    homePrice: ""
  });

  const loanOptions = [
    {
      id: "purchase",
      title: "Buying a home", 
      subtitle: "Purchase a new home",
      icon: <Home className="h-8 w-8" />,
      gradient: "from-better-green/10 to-better-teal/10"
    },
    {
      id: "refinance", 
      title: "Refinancing my mortgage",
      subtitle: "Lower your rate or get cash",
      icon: <RefreshCw className="h-8 w-8" />,
      gradient: "from-better-teal/10 to-better-emerald/10"
    },
    {
      id: "heloc",
      title: "Get cash from my home", 
      subtitle: "HELOC or cash-out refinance",
      icon: <Banknote className="h-8 w-8" />,
      gradient: "from-better-emerald/10 to-better-green/10"
    }
  ];

  const benefits = [
    "Custom mortgage rates",
    "Exclusive offers", 
    "A personalized dashboard"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", { selectedOption, ...formData });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section with Betsy */}
      <section className="py-12 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">👋</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Hi, I'm Betsy!
            </h1>
            <p className="text-xl text-muted-foreground">
              What can I help you with?
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">$100B</div>
              <div className="text-sm text-muted-foreground">home loans funded entirely online</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">400K</div>
              <div className="text-sm text-muted-foreground">Customers who chose a Better Mortgage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Options */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {loanOptions.map((option) => (
              <Card 
                key={option.id}
                className={`p-6 cursor-pointer transition-all hover:shadow-card border-2 ${
                  selectedOption === option.id 
                    ? 'border-primary bg-gradient-to-br ' + option.gradient
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setSelectedOption(option.id)}
              >
                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                    selectedOption === option.id ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                  }`}>
                    {option.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{option.title}</h3>
                  <p className="text-sm text-muted-foreground">{option.subtitle}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Form Section */}
          {selectedOption && (
            <Card className="p-8 animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-4">
                  Let's get you started!
                </h2>
                <p className="text-muted-foreground mb-6">
                  After a few questions, you'll unlock:
                </p>
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                  {benefits.map((benefit, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      placeholder="Smith"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                      placeholder="12345"
                      required
                    />
                  </div>
                  <div>
                    <Label>Credit Score Range</Label>
                    <Select value={formData.creditScore} onValueChange={(value) => setFormData({...formData, creditScore: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select credit score range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="740+">Excellent (740+)</SelectItem>
                        <SelectItem value="670-739">Good (670-739)</SelectItem>
                        <SelectItem value="580-669">Fair (580-669)</SelectItem>
                        <SelectItem value="580-">Poor (Below 580)</SelectItem>
                        <SelectItem value="unknown">I don't know</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {selectedOption === "purchase" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="income">Annual Household Income</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                        <Input
                          id="income"
                          type="number"
                          value={formData.income}
                          onChange={(e) => setFormData({...formData, income: e.target.value})}
                          placeholder="75000"
                          className="pl-8"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="homePrice">Expected Home Price</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                        <Input
                          id="homePrice"
                          type="number"
                          value={formData.homePrice}
                          onChange={(e) => setFormData({...formData, homePrice: e.target.value})}
                          placeholder="300000"
                          className="pl-8"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="text-center pt-6">
                  <Button type="submit" variant="cta" size="xl" className="w-full md:w-auto">
                    Continue to Pre-Approval
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Takes 3 minutes • No impact to credit score</span>
                  </div>
                </div>
              </form>
            </Card>
          )}
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-8">Why choose Better?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Secure & Safe</h3>
              <p className="text-sm text-muted-foreground">Your data is protected with bank-level security</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Fast Process</h3>
              <p className="text-sm text-muted-foreground">Get pre-approved in minutes, not weeks</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Top Rated</h3>
              <p className="text-sm text-muted-foreground">4.4/5 stars from 400K+ customers</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Start;