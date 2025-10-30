"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowDownRight, ArrowUpRight, Send, Coins, TrendingUp, Download, Search } from "lucide-react"

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const transactions = [
    {
      id: "tx_001",
      type: "deposit",
      asset: "BTC",
      amount: "+1.0000",
      usdValue: "+Rs2,261,500",
      status: "completed",
      timestamp: "2024-01-15 14:30:25",
      fee: "$2.50",
      hash: "0x1234...5678",
      from: "External Wallet",
      to: "Your Wallet",
    },
    {
      id: "tx_002",
      type: "withdraw",
      asset: "USDC",
      amount: "-500.00",
      usdValue: "-Rs25,000",
      status: "pending",
      timestamp: "2024-01-15 12:15:10",
      fee: "$1.00",
      hash: "0x2345...6789",
      from: "Your Wallet",
      to: "External Wallet",
    },
    {
      id: "tx_003",
      type: "transfer",
      asset: "ETH",
      amount: "-0.5000",
      usdValue: "-Rs64,025",
      status: "completed",
      timestamp: "2024-01-14 18:45:33",
      fee: "$5.20",
      hash: "0x3456...7890",
      from: "Your Wallet",
      to: "0x742d...C4C4",
    },
    {
      id: "tx_004",
      type: "stake",
      asset: "ETH",
      amount: "+2.0000",
      usdValue: "+Rs256,100",
      status: "completed",
      timestamp: "2024-01-14 10:20:15",
      fee: "$3.80",
      hash: "0x4567...8901",
      from: "Your Wallet",
      to: "Staking Pool",
    },
    {
      id: "tx_005",
      type: "swap",
      asset: "LINK → ETH",
      amount: "100 → 0.05",
      usdValue: "Rs6,403",
      status: "completed",
      timestamp: "2024-01-13 16:30:45",
      fee: "$2.15",
      hash: "0x5678...9012",
      from: "DEX",
      to: "Your Wallet",
    },
    {
      id: "tx_006",
      type: "lend",
      asset: "USDC",
      amount: "+5000.00",
      usdValue: "+Rs250,000",
      status: "completed",
      timestamp: "2024-01-12 09:15:20",
      fee: "$0.50",
      hash: "0x6789...0123",
      from: "Your Wallet",
      to: "Lending Pool",
    },
    {
      id: "tx_007",
      type: "deposit",
      asset: "LINK",
      amount: "+100.00",
      usdValue: "+Rs64,000",
      status: "failed",
      timestamp: "2024-01-11 14:22:18",
      fee: "$0.00",
      hash: "0x7890...1234",
      from: "External Wallet",
      to: "Your Wallet",
    },
    {
      id: "tx_008",
      type: "reward",
      asset: "ETH",
      amount: "+0.0250",
      usdValue: "+Rs3,207",
      status: "completed",
      timestamp: "2024-01-10 12:00:00",
      fee: "$0.00",
      hash: "0x8901...2345",
      from: "Staking Rewards",
      to: "Your Wallet",
    },
  ]

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <ArrowDownRight className="h-5 w-5 text-green-600" />
      case "withdraw":
        return <ArrowUpRight className="h-5 w-5 text-red-600" />
      case "transfer":
        return <Send className="h-5 w-5 text-blue-600" />
      case "stake":
      case "lend":
        return <Coins className="h-5 w-5 text-purple-600" />
      case "swap":
        return <TrendingUp className="h-5 w-5 text-orange-600" />
      case "reward":
        return <TrendingUp className="h-5 w-5 text-green-600" />
      default:
        return <Coins className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="default">Completed</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.asset.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.hash.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || tx.type === filterType
    const matchesStatus = filterStatus === "all" || tx.status === filterStatus

    return matchesSearch && matchesType && matchesStatus
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Transaction History</h1>
        <p className="text-gray-600 mt-2">View and manage your transaction history</p>
      </div>

      {/* Filters and Search */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Filter and search your transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="deposit">Deposit</SelectItem>
                  <SelectItem value="withdraw">Withdraw</SelectItem>
                  <SelectItem value="transfer">Transfer</SelectItem>
                  <SelectItem value="stake">Stake</SelectItem>
                  <SelectItem value="swap">Swap</SelectItem>
                  <SelectItem value="lend">Lend</SelectItem>
                  <SelectItem value="reward">Reward</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Actions</label>
              <Button className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction List */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    {getTransactionIcon(tx.type)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium capitalize">{tx.type}</p>
                      {getStatusBadge(tx.status)}
                    </div>
                    <p className="text-sm text-gray-600">{tx.asset}</p>
                    <p className="text-xs text-gray-500">{tx.timestamp}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-medium">{tx.amount}</p>
                  <p className="text-sm text-gray-600">{tx.usdValue}</p>
                  <p className="text-xs text-gray-500">Fee: {tx.fee}</p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-gray-500 font-mono">{tx.hash}</p>
                  <p className="text-xs text-gray-400">
                    {tx.from} → {tx.to}
                  </p>
                </div>
              </div>
            ))}

            {filteredTransactions.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">No transactions found matching your criteria.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Transaction Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Deposits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Rs2,325,500</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Withdrawals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">Rs114,025</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Fees Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs15.15</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
