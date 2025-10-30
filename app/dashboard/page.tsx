"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Bitcoin,
  Coins,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function DashboardPage() {
  const { user } = useAuth()
  const [depositAmount, setDepositAmount] = useState("")
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [swapFromAmount, setSwapFromAmount] = useState("")
  const [stakeAmount, setStakeAmount] = useState("")
  const [selectedDepositCurrency, setSelectedDepositCurrency] = useState("BTC")
  const [selectedWithdrawCurrency, setSelectedWithdrawCurrency] = useState("BTC")
  const [selectedSwapFrom, setSelectedSwapFrom] = useState("BTC")
  const [selectedSwapTo, setSelectedSwapTo] = useState("ETH")
  const [selectedStakeCurrency, setSelectedStakeCurrency] = useState("ETH")

  const portfolioData = [
    { name: "Bitcoin", symbol: "BTC", amount: "0.0032", value: "Rs7,450", change: "+5.2%", positive: true },
    { name: "Ethereum", symbol: "ETH", amount: "0.1245", value: "Rs4,230", change: "+2.8%", positive: true },
    { name: "USDC", symbol: "USDC", amount: "250.00", value: "Rs12,500", change: "0.0%", positive: true },
    { name: "Chainlink", symbol: "LINK", amount: "45.67", value: "Rs3,420", change: "-1.2%", positive: false },
  ]

  const recentTransactions = [
    { type: "deposit", amount: "+Rs2,500", currency: "USDC", time: "2 hours ago" },
    { type: "withdraw", amount: "-Rs1,200", currency: "Bitcoin", time: "5 hours ago" },
    { type: "stake", amount: "+Rs3,100", currency: "Ethereum", time: "1 day ago" },
    { type: "swap", amount: "Rs800 → Rs850", currency: "Exchange", time: "2 days ago" },
  ]

  const totalValue = portfolioData.reduce(
    (sum, asset) => sum + Number.parseFloat(asset.value.replace("Rs", "").replace(",", "")),
    0,
  )

  const currencies = [
    { symbol: "BTC", name: "Bitcoin" },
    { symbol: "ETH", name: "Ethereum" },
    { symbol: "USDC", name: "USD Coin" },
    { symbol: "LINK", name: "Chainlink" },
  ]

  const handleDeposit = () => {
    if (!depositAmount || !selectedDepositCurrency) return

    // Simulate deposit processing
toast({
  title: "Deposit In Progress",
  description: "Your funds are being processed. Please wait a moment...",
  variant: "default",        // use "success" or "destructive" if styled
  duration: 4000,            // 4 seconds
});
    setDepositAmount("")
    // In a real app, this would make an API call
  }

  const handleWithdraw = () => {
    if (!withdrawAmount || !selectedWithdrawCurrency) return

    // Simulate withdrawal processing
    toast({
  title: "Deposit In Progress",
  description: "Your funds are being processed. Please wait a moment...",
  variant: "default",        // use "success" or "destructive" if styled
  duration: 4000,            // 4 seconds
});
    setWithdrawAmount("")
    // In a real app, this would make an API call
  }

  const handleSwap = () => {
    if (!swapFromAmount || !selectedSwapFrom || !selectedSwapTo) return

    // Simulate swap processing
    // alert(`Swapping ${swapFromAmount} ${selectedSwapFrom} to ${selectedSwapTo}...`)
    toast({
  title: "Deposit In Progress",
  description: "swapping funds. Please wait a moment...",
  variant: "default",        // use "success" or "destructive" if styled
  duration: 4000,            // 4 seconds
});
    setSwapFromAmount("")
    // In a real app, this would make an API call
  }

  const handleStake = () => {
    if (!stakeAmount || !selectedStakeCurrency) return

    // Simulate staking processing
    // alert(`Staking ${stakeAmount} ${selectedStakeCurrency}...`)
    toast({
  title: "Stake In Progress",
  description: "Your funds are being processed. Please wait a moment...",
  variant: "default",        // use "success" or "destructive" if styled
  duration: 4000,            // 4 seconds
});
    setStakeAmount("")
    // In a real app, this would make an API call
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, Hamza Ahmed!</h1>
        <p className="text-gray-600 mt-2">Here's your portfolio overview</p>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Portfolio</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs{totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs12,500</div>
            <p className="text-xs text-muted-foreground">USDC ready to use</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Staked Assets</CardTitle>
            <Coins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs4,230</div>
            <p className="text-xs text-muted-foreground">Earning 5.2% APY</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Loans</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs8,750</div>
            <p className="text-xs text-muted-foreground">2.8% interest rate</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Portfolio Assets */}
        <Card>
          <CardHeader>
            <CardTitle>Your Assets</CardTitle>
            <CardDescription>Current cryptocurrency holdings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {portfolioData.map((asset, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <Bitcoin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{asset.name}</p>
                      <p className="text-sm text-gray-600">
                        {asset.amount} {asset.symbol}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{asset.value}</p>
                    <Badge variant={asset.positive ? "default" : "destructive"} className="text-xs">
                      {asset.positive ? (
                        <TrendingUp className="h-3 w-3 mr-1" />
                      ) : (
                        <TrendingDown className="h-3 w-3 mr-1" />
                      )}
                      {asset.change}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((tx, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        tx.type === "deposit" ? "bg-green-100" : tx.type === "withdraw" ? "bg-red-100" : "bg-blue-100"
                      }`}
                    >
                      {tx.type === "deposit" ? (
                        <ArrowDownRight className="h-5 w-5 text-green-600" />
                      ) : tx.type === "withdraw" ? (
                        <ArrowUpRight className="h-5 w-5 text-red-600" />
                      ) : (
                        <Coins className="h-5 w-5 text-blue-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium capitalize">{tx.type}</p>
                      <p className="text-sm text-gray-600">{tx.currency}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{tx.amount}</p>
                    <p className="text-sm text-gray-600">{tx.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks you can perform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Deposit Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <Button className="h-20 flex flex-col space-y-2">
                  <ArrowDownRight className="h-6 w-6" />
                  <span>Deposit</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Deposit Cryptocurrency</DialogTitle>
                  <DialogDescription>
                    Add funds to your DeFiBank account. Select the currency and enter the amount.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="deposit-currency">Currency</Label>
                    <Select value={selectedDepositCurrency} onValueChange={setSelectedDepositCurrency}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.symbol} value={currency.symbol}>
                            {currency.name} ({currency.symbol})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="deposit-amount">Amount</Label>
                    <Input
                      id="deposit-amount"
                      type="number"
                      placeholder="0.00"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleDeposit} disabled={!depositAmount}>
                    Deposit {selectedDepositCurrency}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {/* Withdraw Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-20 flex flex-col space-y-2">
                  <ArrowUpRight className="h-6 w-6" />
                  <span>Withdraw</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Withdraw Cryptocurrency</DialogTitle>
                  <DialogDescription>
                    Withdraw funds from your DeFiBank account. Select the currency and enter the amount.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="withdraw-currency">Currency</Label>
                    <Select value={selectedWithdrawCurrency} onValueChange={setSelectedWithdrawCurrency}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.symbol} value={currency.symbol}>
                            {currency.name} ({currency.symbol})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="withdraw-amount">Amount</Label>
                    <Input
                      id="withdraw-amount"
                      type="number"
                      placeholder="0.00"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleWithdraw} disabled={!withdrawAmount}>
                    Withdraw {selectedWithdrawCurrency}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {/* Swap Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-20 flex flex-col space-y-2">
                  <Coins className="h-6 w-6" />
                  <span>Swap</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Swap Cryptocurrency</DialogTitle>
                  <DialogDescription>
                    Exchange one cryptocurrency for another. Select the currencies and enter the amount.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="swap-from">From</Label>
                    <Select value={selectedSwapFrom} onValueChange={setSelectedSwapFrom}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.symbol} value={currency.symbol}>
                            {currency.name} ({currency.symbol})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="swap-amount">Amount</Label>
                    <Input
                      id="swap-amount"
                      type="number"
                      placeholder="0.00"
                      value={swapFromAmount}
                      onChange={(e) => setSwapFromAmount(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="swap-to">To</Label>
                    <Select value={selectedSwapTo} onValueChange={setSelectedSwapTo}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.symbol} value={currency.symbol}>
                            {currency.name} ({currency.symbol})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleSwap} disabled={!swapFromAmount || selectedSwapFrom === selectedSwapTo}>
                    Swap {selectedSwapFrom} to {selectedSwapTo}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {/* Stake Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-20 flex flex-col space-y-2">
                  <TrendingUp className="h-6 w-6" />
                  <span>Stake</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Stake Cryptocurrency</DialogTitle>
                  <DialogDescription>
                    Stake your crypto to earn rewards. Select the currency and enter the amount to stake.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="stake-currency">Currency</Label>
                    <Select value={selectedStakeCurrency} onValueChange={setSelectedStakeCurrency}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.symbol} value={currency.symbol}>
                            {currency.name} ({currency.symbol})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="stake-amount">Amount</Label>
                    <Input
                      id="stake-amount"
                      type="number"
                      placeholder="0.00"
                      value={stakeAmount}
                      onChange={(e) => setStakeAmount(e.target.value)}
                    />
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      Estimated APY: <span className="font-semibold">5.2%</span>
                    </p>
                    <p className="text-xs text-blue-600 mt-1">Rewards are distributed daily</p>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleStake} disabled={!stakeAmount}>
                    Stake {selectedStakeCurrency}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
