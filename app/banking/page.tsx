"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowDownRight, ArrowUpRight, Send, QrCode, Copy, Wallet, Bitcoin, Coins } from "lucide-react"

export default function BankingPage() {
  const [depositAmount, setDepositAmount] = useState("")
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [transferAmount, setTransferAmount] = useState("")
  const [transferAddress, setTransferAddress] = useState("")
  const [selectedCurrency, setSelectedCurrency] = useState("BTC")

  const walletBalances = [
    { currency: "Bitcoin", symbol: "BTC", balance: "0.5432", usdValue: "Rs 1,245,670", icon: Bitcoin },
    { currency: "Ethereum", symbol: "ETH", balance: "3.2145", usdValue: "Rs 423,456", icon: Coins },
    { currency: "USDC", symbol: "USDC", balance: "5000.00", usdValue: "Rs 250,000", icon: Wallet },
    { currency: "Chainlink", symbol: "LINK", balance: "245.67", usdValue: "Rs 172,839", icon: Coins },
  ]

  const handleDeposit = () => {
    console.log("Deposit:", depositAmount, selectedCurrency)
    // Handle deposit logic
  }

  const handleWithdraw = () => {
    console.log("Withdraw:", withdrawAmount, selectedCurrency)
    // Handle withdraw logic
  }

  const handleTransfer = () => {
    console.log("Transfer:", transferAmount, selectedCurrency, "to", transferAddress)
    // Handle transfer logic
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Crypto Banking</h1>
        <p className="text-gray-600 mt-2">Manage your cryptocurrency assets</p>
      </div>

      {/* Wallet Balances */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {walletBalances.map((wallet, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{wallet.currency}</CardTitle>
              <wallet.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{wallet.balance}</div>
              <p className="text-xs text-muted-foreground">{wallet.usdValue}</p>
              <Badge variant="outline" className="mt-2">
                {wallet.symbol}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Banking Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Banking Operations</CardTitle>
            <CardDescription>Deposit, withdraw, and transfer cryptocurrencies</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="deposit" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="deposit">Deposit</TabsTrigger>
                <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
                <TabsTrigger value="transfer">Transfer</TabsTrigger>
              </TabsList>

              <TabsContent value="deposit" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="deposit-currency">Currency</Label>
                  <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
                      <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
                      <SelectItem value="USDC">USD Coin (USDC)</SelectItem>
                      <SelectItem value="LINK">Chainlink (LINK)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deposit-amount">Amount</Label>
                  <Input
                    id="deposit-amount"
                    type="number"
                    placeholder="0.00"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                  />
                </div>
                <Button onClick={handleDeposit} className="w-full">
                  <ArrowDownRight className="mr-2 h-4 w-4" />
                  Deposit {selectedCurrency}
                </Button>
              </TabsContent>

              <TabsContent value="withdraw" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="withdraw-currency">Currency</Label>
                  <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
                      <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
                      <SelectItem value="USDC">USD Coin (USDC)</SelectItem>
                      <SelectItem value="LINK">Chainlink (LINK)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="withdraw-amount">Amount</Label>
                  <Input
                    id="withdraw-amount"
                    type="number"
                    placeholder="0.00"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                  />
                </div>
                <Button onClick={handleWithdraw} className="w-full" variant="outline">
                  <ArrowUpRight className="mr-2 h-4 w-4" />
                  Withdraw {selectedCurrency}
                </Button>
              </TabsContent>

              <TabsContent value="transfer" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="transfer-currency">Currency</Label>
                  <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
                      <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
                      <SelectItem value="USDC">USD Coin (USDC)</SelectItem>
                      <SelectItem value="LINK">Chainlink (LINK)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="transfer-address">Recipient Address</Label>
                  <Input
                    id="transfer-address"
                    placeholder="0x..."
                    value={transferAddress}
                    onChange={(e) => setTransferAddress(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="transfer-amount">Amount</Label>
                  <Input
                    id="transfer-amount"
                    type="number"
                    placeholder="0.00"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                  />
                </div>
                <Button onClick={handleTransfer} className="w-full">
                  <Send className="mr-2 h-4 w-4" />
                  Send {selectedCurrency}
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Wallet Information */}
        <Card>
          <CardHeader>
            <CardTitle>Wallet Information</CardTitle>
            <CardDescription>Your wallet addresses and QR codes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">Bitcoin Address</p>
                  <p className="text-sm text-gray-600 font-mono">bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</p>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <QrCode className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">Ethereum Address</p>
                  <p className="text-sm text-gray-600 font-mono">0x742d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4</p>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <QrCode className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-medium mb-2">Security Features</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Two-Factor Authentication</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Multi-Signature</span>
                  <Badge variant="default">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Hardware Wallet</span>
                  <Badge variant="outline">Not Connected</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Banking Activity */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Recent Banking Activity</CardTitle>
          <CardDescription>Your latest cryptocurrency transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { type: "Deposit", amount: "+1.0 BTC", status: "Completed", time: "2 hours ago", fee: "Rs 125" },
              { type: "Withdraw", amount: "-500 USDC", status: "Pending", time: "5 hours ago", fee: "Rs 50" },
              { type: "Transfer", amount: "-0.5 ETH", status: "Completed", time: "1 day ago", fee: "Rs 260" },
              { type: "Deposit", amount: "+100 LINK", status: "Completed", time: "2 days ago", fee: "Rs 25" },
            ].map((tx, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.type === "Deposit" ? "bg-green-100" : tx.type === "Withdraw" ? "bg-red-100" : "bg-blue-100"
                    }`}
                  >
                    {tx.type === "Deposit" ? (
                      <ArrowDownRight className="h-5 w-5 text-green-600" />
                    ) : tx.type === "Withdraw" ? (
                      <ArrowUpRight className="h-5 w-5 text-red-600" />
                    ) : (
                      <Send className="h-5 w-5 text-blue-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{tx.type}</p>
                    <p className="text-sm text-gray-600">{tx.amount}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={tx.status === "Completed" ? "default" : "secondary"}>{tx.status}</Badge>
                  <p className="text-sm text-gray-600 mt-1">{tx.time}</p>
                  <p className="text-xs text-gray-500">Fee: {tx.fee}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
