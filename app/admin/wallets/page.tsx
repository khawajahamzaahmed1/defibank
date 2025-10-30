"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Wallet,
  Bitcoin,
  Coins,
  TrendingUp,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Send,
  ArrowUpRight,
  ArrowDownRight,
  Shield,
  AlertTriangle,
} from "lucide-react"

export default function WalletManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAsset, setSelectedAsset] = useState("all")

  const walletStats = [
    { title: "Total Wallets", value: "2,847", change: "+12", icon: Wallet },
    { title: "Total Balance", value: "Rs 2.4B", change: "+8.2%", icon: Coins },
    { title: "Active Wallets", value: "1,923", change: "+15.3%", icon: TrendingUp },
    { title: "Frozen Wallets", value: "23", change: "-5", icon: Shield },
  ]

  const assetOverview = [
    {
      asset: "Bitcoin",
      symbol: "BTC",
      totalBalance: "145.67",
      valueInPKR: "Rs 329,847,250",
      wallets: 1247,
      percentage: 45.2,
      change: "+8.5%",
      status: "healthy",
      icon: Bitcoin,
    },
    {
      asset: "Ethereum",
      symbol: "ETH",
      totalBalance: "2,847.23",
      valueInPKR: "Rs 198,456,780",
      wallets: 1456,
      percentage: 27.1,
      change: "+12.3%",
      status: "healthy",
      icon: Coins,
    },
    {
      asset: "USDC",
      symbol: "USDC",
      totalBalance: "456,789.12",
      valueInPKR: "Rs 127,890,456",
      wallets: 2134,
      percentage: 17.4,
      change: "+5.7%",
      status: "healthy",
      icon: Coins,
    },
    {
      asset: "Chainlink",
      symbol: "LINK",
      totalBalance: "89,456.78",
      valueInPKR: "Rs 75,234,890",
      wallets: 876,
      percentage: 10.3,
      change: "-2.1%",
      status: "warning",
      icon: Coins,
    },
  ]

  const walletTransactions = [
    {
      id: "TXN001",
      wallet: "0x742d35Cc...C4C4C4C4",
      user: "Hamza Ahmed",
      type: "deposit",
      asset: "BTC",
      amount: "+1.0000",
      value: "+Rs 2,261,500",
      timestamp: "2024-01-15 14:30:25",
      status: "completed",
      fee: "Rs 125",
    },
    {
      id: "TXN002",
      wallet: "0x123d35Cc...C4C4C4C4",
      user: "Hamza Ahmad",
      type: "withdraw",
      asset: "USDC",
      amount: "-500.00",
      value: "-Rs 25,000",
      timestamp: "2024-01-15 12:15:10",
      status: "pending",
      fee: "Rs 50",
    },
    {
      id: "TXN003",
      wallet: "0x456d35Cc...C4C4C4C4",
      user: "Madiha Akram",
      type: "transfer",
      asset: "ETH",
      amount: "-0.5000",
      value: "-Rs 64,025",
      timestamp: "2024-01-14 18:45:33",
      status: "failed",
      fee: "Rs 260",
    },
  ]

  const hotWallets = [
    {
      id: "HOT001",
      asset: "BTC",
      address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
      balance: "12.45678",
      valueInPKR: "Rs 28,234,567",
      threshold: "80%",
      currentLevel: 65,
      status: "healthy",
      lastRefill: "2024-01-14 10:30:00",
    },
    {
      id: "HOT002",
      asset: "ETH",
      address: "0x742d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      balance: "234.5678",
      valueInPKR: "Rs 16,789,456",
      threshold: "75%",
      currentLevel: 85,
      status: "warning",
      lastRefill: "2024-01-13 15:45:00",
    },
    {
      id: "HOT003",
      asset: "USDC",
      address: "0x123d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      balance: "45,678.90",
      valueInPKR: "Rs 12,789,456",
      threshold: "70%",
      currentLevel: 45,
      status: "healthy",
      lastRefill: "2024-01-15 09:20:00",
    },
  ]

  const coldWallets = [
    {
      id: "COLD001",
      asset: "BTC",
      address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
      balance: "123.45678",
      valueInPKR: "Rs 279,847,250",
      percentage: 89.2,
      lastAccess: "2024-01-10 14:30:00",
      status: "secure",
    },
    {
      id: "COLD002",
      asset: "ETH",
      address: "0x742d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      balance: "2,456.789",
      valueInPKR: "Rs 175,678,890",
      percentage: 86.3,
      lastAccess: "2024-01-08 11:15:00",
      status: "secure",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "healthy":
      case "secure":
        return <Badge className="bg-green-100 text-green-800">Healthy</Badge>
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>
      case "critical":
        return <Badge variant="destructive">Critical</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <ArrowDownRight className="h-4 w-4 text-green-600" />
      case "withdraw":
        return <ArrowUpRight className="h-4 w-4 text-red-600" />
      case "transfer":
        return <Send className="h-4 w-4 text-blue-600" />
      default:
        return <Coins className="h-4 w-4 text-gray-600" />
    }
  }

  const getTransactionStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Wallet Management</h1>
          <p className="text-gray-600 mt-1">Monitor and manage platform wallets and balances</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Balances
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Shield className="h-4 w-4 mr-2" />
            Security Check
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {walletStats.map((stat, index) => (
          <Card key={index} className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.change.startsWith("+") ? "text-green-600" : "text-red-600"}>{stat.change}</span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Asset Overview</TabsTrigger>
          <TabsTrigger value="hot">Hot Wallets</TabsTrigger>
          <TabsTrigger value="cold">Cold Storage</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Coins className="h-5 w-5 mr-2" />
                Asset Distribution
              </CardTitle>
              <CardDescription>Total platform assets and their distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {assetOverview.map((asset, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <asset.icon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-medium text-lg">{asset.asset}</h3>
                          <p className="text-sm text-gray-600">{asset.symbol}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          {getStatusBadge(asset.status)}
                          <Badge variant="outline">{asset.change}</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Total Balance</p>
                        <p className="font-medium">
                          {asset.totalBalance} {asset.symbol}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Value (PKR)</p>
                        <p className="font-medium">{asset.valueInPKR}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Active Wallets</p>
                        <p className="font-medium">{asset.wallets.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Portfolio %</p>
                        <p className="font-medium">{asset.percentage}%</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Portfolio Allocation</span>
                        <span>{asset.percentage}%</span>
                      </div>
                      <Progress value={asset.percentage} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hot" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Wallet className="h-5 w-5 mr-2 text-orange-600" />
                Hot Wallets
              </CardTitle>
              <CardDescription>Active wallets for daily operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {hotWallets.map((wallet) => (
                  <div key={wallet.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium">{wallet.asset} Hot Wallet</h4>
                          {getStatusBadge(wallet.status)}
                        </div>
                        <p className="text-sm text-gray-600 font-mono">{wallet.address}</p>
                        <p className="text-xs text-gray-500">Last refill: {wallet.lastRefill}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          {wallet.balance} {wallet.asset}
                        </p>
                        <p className="text-sm text-gray-600">{wallet.valueInPKR}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Balance Level</span>
                        <span>
                          {wallet.currentLevel}% (Threshold: {wallet.threshold})
                        </span>
                      </div>
                      <Progress
                        value={wallet.currentLevel}
                        className={`h-2 ${wallet.currentLevel > 80 ? "bg-red-100" : "bg-green-100"}`}
                      />
                      {wallet.currentLevel > 80 && (
                        <div className="flex items-center space-x-1 text-sm text-orange-600">
                          <AlertTriangle className="h-4 w-4" />
                          <span>Refill recommended</span>
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-2 mt-4">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Send className="h-3 w-3 mr-1" />
                        Transfer
                      </Button>
                      {wallet.currentLevel > 80 && (
                        <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                          <ArrowDownRight className="h-3 w-3 mr-1" />
                          Refill
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cold" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2 text-blue-600" />
                Cold Storage
              </CardTitle>
              <CardDescription>Secure offline storage wallets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {coldWallets.map((wallet) => (
                  <div key={wallet.id} className="p-4 border-l-4 border-l-blue-500 bg-blue-50 rounded">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium">{wallet.asset} Cold Storage</h4>
                          {getStatusBadge(wallet.status)}
                        </div>
                        <p className="text-sm text-gray-600 font-mono">{wallet.address}</p>
                        <p className="text-xs text-gray-500">Last access: {wallet.lastAccess}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          {wallet.balance} {wallet.asset}
                        </p>
                        <p className="text-sm text-gray-600">{wallet.valueInPKR}</p>
                        <p className="text-xs text-gray-500">{wallet.percentage}% of total</p>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Shield className="h-3 w-3 mr-1" />
                        Security Check
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Recent Wallet Transactions
              </CardTitle>
              <CardDescription>Latest wallet activity and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by wallet address or transaction ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedAsset} onValueChange={setSelectedAsset}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Asset" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Assets</SelectItem>
                    <SelectItem value="BTC">Bitcoin</SelectItem>
                    <SelectItem value="ETH">Ethereum</SelectItem>
                    <SelectItem value="USDC">USDC</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>

              {/* Transaction List */}
              <div className="space-y-4">
                {walletTransactions.map((tx) => (
                  <div key={tx.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          {getTransactionIcon(tx.type)}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium">#{tx.id}</h3>
                            {getTransactionStatusBadge(tx.status)}
                          </div>
                          <div className="text-sm text-gray-600">
                            <p>
                              {tx.user} • {tx.type} • {tx.asset}
                            </p>
                            <p className="font-mono">{tx.wallet}</p>
                          </div>
                          <div className="text-sm text-gray-500">
                            {tx.timestamp} • Fee: {tx.fee}
                          </div>
                        </div>
                      </div>

                      <div className="text-right space-y-1">
                        <div className="text-lg font-bold">{tx.amount}</div>
                        <div className="text-sm text-gray-600">{tx.value}</div>
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
