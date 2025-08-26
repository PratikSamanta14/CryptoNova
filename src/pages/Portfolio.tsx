import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  Percent,
  Target,
  Star,
  StarOff,
  Settings,
  Download
} from "lucide-react";

const Portfolio = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1D");

  // Mock portfolio data
  const portfolioData = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      amount: 0.5,
      value: 33617.28,
      cost: 30000,
      profit: 3617.28,
      profitPercent: 12.06,
      allocation: 45.2,
      isFavorite: true,
      icon: "₿"
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      amount: 8.2,
      value: 28345.60,
      cost: 25000,
      profit: 3345.60,
      profitPercent: 13.38,
      allocation: 38.1,
      isFavorite: true,
      icon: "Ξ"
    },
    {
      symbol: "SOL",
      name: "Solana",
      amount: 50,
      value: 11728.00,
      cost: 10000,
      profit: 1728.00,
      profitPercent: 17.28,
      allocation: 15.8,
      isFavorite: false,
      icon: "◎"
    },
    {
      symbol: "ADA",
      name: "Cardano",
      amount: 500,
      value: 615.00,
      cost: 700,
      profit: -85.00,
      profitPercent: -12.14,
      allocation: 0.9,
      isFavorite: false,
      icon: "₳"
    }
  ];

  const totalValue = portfolioData.reduce((sum, coin) => sum + coin.value, 0);
  const totalCost = portfolioData.reduce((sum, coin) => sum + coin.cost, 0);
  const totalProfit = totalValue - totalCost;
  const totalProfitPercent = (totalProfit / totalCost) * 100;

  // Pie chart data
  const pieData = portfolioData.map(coin => ({
    name: coin.symbol,
    value: coin.allocation,
    amount: coin.value,
    color: coin.symbol === 'BTC' ? '#f7931a' : 
           coin.symbol === 'ETH' ? '#627eea' :
           coin.symbol === 'SOL' ? '#9945ff' : '#0d1421'
  }));

  // Performance chart data
  const performanceData = [
    { period: '1D', value: totalValue, profit: 145.67 },
    { period: '1W', value: totalValue - 890.23, profit: 1234.56 },
    { period: '1M', value: totalValue - 2345.67, profit: 3456.78 },
    { period: '3M', value: totalValue - 4567.89, profit: 5678.90 },
    { period: '1Y', value: totalValue - 12345.67, profit: totalProfit },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-card p-4 border border-card-border">
          <p className="text-foreground font-medium">{data.name}</p>
          <p className="text-sm text-muted-foreground">
            {data.value.toFixed(1)}% (${data.amount.toLocaleString()})
          </p>
        </div>
      );
    }
    return null;
  };

  const toggleFavorite = (symbol: string) => {
    // Implementation for toggling favorites would go here
    console.log(`Toggle favorite for ${symbol}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Portfolio
            </h1>
            <p className="text-muted-foreground">
              Track your crypto investments and performance
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" className="border-card-border hover:bg-card-secondary">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" className="border-card-border hover:bg-card-secondary">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button className="bg-primary hover:bg-primary-dark crypto-glow">
              <Plus className="w-4 h-4 mr-2" />
              Add Asset
            </Button>
          </div>
        </div>

        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Total Value</span>
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">
              ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div className={`text-sm font-medium ${totalProfit >= 0 ? 'text-success' : 'text-danger'}`}>
              {totalProfit >= 0 ? '+' : ''}${totalProfit.toFixed(2)} ({totalProfitPercent.toFixed(2)}%)
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Total Cost</span>
              <Target className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">
              ${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-sm text-muted-foreground">
              Initial investment
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">24h Change</span>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <div className="text-3xl font-bold text-success mb-2">
              +$145.67
            </div>
            <div className="text-sm text-success font-medium">
              +0.20%
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Assets</span>
              <Percent className="w-4 h-4 text-accent" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">
              {portfolioData.length}
            </div>
            <div className="text-sm text-muted-foreground">
              Different coins
            </div>
          </div>
        </div>

        {/* Charts and Holdings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Allocation Chart */}
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold text-foreground mb-6">Asset Allocation</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {pieData.map((entry, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  ></div>
                  <span className="text-sm text-muted-foreground">
                    {entry.name} ({entry.value.toFixed(1)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Holdings List */}
          <div className="lg:col-span-2 glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-foreground">Holdings</h3>
              <div className="flex space-x-2">
                {["1D", "1W", "1M", "3M", "1Y"].map((period) => (
                  <Button
                    key={period}
                    variant={selectedTimeframe === period ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedTimeframe(period)}
                    className={selectedTimeframe === period ? "bg-primary" : ""}
                  >
                    {period}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {portfolioData.map((coin) => (
                <div key={coin.symbol} className="flex items-center justify-between p-4 rounded-lg bg-card-secondary/30 border border-card-border hover:bg-card-secondary/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center">
                      <span className="text-lg font-bold">{coin.icon}</span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-foreground">{coin.symbol}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => toggleFavorite(coin.symbol)}
                        >
                          {coin.isFavorite ? (
                            <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          ) : (
                            <StarOff className="w-3 h-3 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                      <div className="text-sm text-muted-foreground">{coin.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {coin.amount} {coin.symbol}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-semibold text-foreground">
                      ${coin.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                    <div className={`text-sm font-medium ${coin.profit >= 0 ? 'text-success' : 'text-danger'}`}>
                      {coin.profit >= 0 ? '+' : ''}${coin.profit.toFixed(2)}
                    </div>
                    <div className={`text-sm font-medium ${coin.profit >= 0 ? 'text-success' : 'text-danger'}`}>
                      ({coin.profit >= 0 ? '+' : ''}{coin.profitPercent.toFixed(2)}%)
                    </div>
                  </div>

                  <div className="text-right">
                    <Badge 
                      variant="secondary" 
                      className={coin.allocation > 30 ? "bg-primary/10 text-primary" : "bg-muted"}
                    >
                      {coin.allocation.toFixed(1)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold text-foreground mb-6">Portfolio Performance</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--card-border))" />
                <XAxis 
                  dataKey="period" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => `$${value.toLocaleString('en-US', { notation: 'compact' })}`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--card-border))',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar dataKey="value" fill="hsl(var(--primary))" name="Portfolio Value" radius={[4, 4, 0, 0]} />
                <Bar dataKey="profit" fill="hsl(var(--success))" name="Profit/Loss" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;