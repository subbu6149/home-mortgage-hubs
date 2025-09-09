import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Link } from "react-router-dom";

export const MortgageCalculatorWidget = () => {
  const [homePrice, setHomePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(7.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [zipCode, setZipCode] = useState("421005");
  const [propertyTax, setPropertyTax] = useState(265);
  const [insurance, setInsurance] = useState(150);

  // Calculate monthly payment
  const calculateMonthlyPayment = () => {
    const principal = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;
    
    if (monthlyRate === 0) {
      return principal / numPayments;
    }
    
    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                          (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    return monthlyPayment;
  };

  const monthlyPrincipalInterest = calculateMonthlyPayment();
  const monthlyPropertyTax = propertyTax;
  const monthlyInsurance = insurance;
  const totalMonthlyPayment = monthlyPrincipalInterest + monthlyPropertyTax + monthlyInsurance;

  // Update down payment when percentage changes
  useEffect(() => {
    const newDownPayment = (homePrice * downPaymentPercent) / 100;
    setDownPayment(newDownPayment);
  }, [downPaymentPercent, homePrice]);

  // Update percentage when down payment changes
  const handleDownPaymentChange = (value: number) => {
    setDownPayment(value);
    const newPercent = (value / homePrice) * 100;
    setDownPaymentPercent(Math.round(newPercent));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Calculator Inputs */}
      <Card className="p-8">
        <h3 className="text-2xl font-bold mb-6">Mortgage Calculator</h3>
        
        <div className="space-y-6">
          {/* Home Price */}
          <div>
            <Label htmlFor="homePrice" className="text-sm font-medium mb-2 block">
              Home price
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="homePrice"
                type="number"
                value={homePrice}
                onChange={(e) => setHomePrice(Number(e.target.value))}
                className="pl-8"
              />
            </div>
          </div>

          {/* Down Payment */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Down payment</Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  type="number"
                  value={Math.round(downPayment)}
                  onChange={(e) => handleDownPaymentChange(Number(e.target.value))}
                  className="pl-8"
                />
              </div>
              <div className="relative">
                <Input
                  type="number"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="pr-8"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
              </div>
            </div>
            <div className="mt-4">
              <Slider
                value={[downPaymentPercent]}
                onValueChange={([value]) => setDownPaymentPercent(value)}
                min={0}
                max={50}
                step={1}
                className="w-full"
              />
            </div>
          </div>

          {/* Length of Loan */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Length of loan</Label>
            <Select value={loanTerm.toString()} onValueChange={(value) => setLoanTerm(Number(value))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 years</SelectItem>
                <SelectItem value="20">20 years</SelectItem>
                <SelectItem value="15">15 years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Interest Rate */}
          <div>
            <Label htmlFor="interestRate" className="text-sm font-medium mb-2 block">
              Interest rate
            </Label>
            <div className="relative">
              <Input
                id="interestRate"
                type="number"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                step="0.1"
                className="pr-8"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
            </div>
          </div>

          {/* ZIP Code */}
          <div>
            <Label htmlFor="zipCode" className="text-sm font-medium mb-2 block">
              ZIP code
            </Label>
            <Input
              id="zipCode"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              placeholder="Enter ZIP code"
            />
          </div>

          {/* Property Tax */}
          <div>
            <Label htmlFor="propertyTax" className="text-sm font-medium mb-2 block">
              Property taxes (monthly)
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="propertyTax"
                type="number"
                value={propertyTax}
                onChange={(e) => setPropertyTax(Number(e.target.value))}
                className="pl-8"
              />
            </div>
          </div>

          {/* Insurance */}
          <div>
            <Label htmlFor="insurance" className="text-sm font-medium mb-2 block">
              Homeowners insurance (monthly)
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="insurance"
                type="number"
                value={insurance}
                onChange={(e) => setInsurance(Number(e.target.value))}
                className="pl-8"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Results */}
      <Card className="p-8">
        <div className="text-center mb-8">
          <div className="text-sm text-muted-foreground mb-2">Monthly payment</div>
          <div className="text-4xl font-bold text-primary mb-4">
            {formatCurrency(totalMonthlyPayment)}/mo
          </div>
          <Link to="/start">
            <Button variant="cta" size="lg" className="w-full">
              Get pre-approved
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1">Home price</div>
            <div className="text-xl font-semibold">{formatCurrency(homePrice)}</div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold mb-4">Monthly payment breakdown</h4>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Principal & interest</span>
                <span className="font-medium">{formatCurrency(monthlyPrincipalInterest)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Property taxes</span>
                <span className="font-medium">{formatCurrency(monthlyPropertyTax)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Homeowners insurance</span>
                <span className="font-medium">{formatCurrency(monthlyInsurance)}</span>
              </div>
              <div className="border-t pt-3 flex justify-between items-center text-lg font-semibold">
                <span>Total monthly payment</span>
                <span className="text-primary">{formatCurrency(totalMonthlyPayment)}</span>
              </div>
            </div>
          </div>

          {/* Visual Progress Bar */}
          <div className="border-t pt-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Principal & Interest</span>
                <span>{Math.round((monthlyPrincipalInterest / totalMonthlyPayment) * 100)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full" 
                  style={{ width: `${(monthlyPrincipalInterest / totalMonthlyPayment) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};