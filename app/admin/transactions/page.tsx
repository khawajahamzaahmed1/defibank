"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  CreditCard,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Send,
  Coins,
  TrendingUp,
  MoreHorizontal,
  Clock,
  DollarSign,
  Activity,
  Flag,
} from "lucide-react"

export default function TransactionManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")

  const transactionStats = [
    { title: "24h Volume", value: "Rs 125.7M", change: "+15.3%", icon: DollarSign },
    { title: "Total Transactions", value: "45,892", change: "+8.2%", icon: CreditCard },
    { title: "Pending Approval", value: "23", change: "-5.1%", icon: Clock },
    { title: "Flagged", value: "7", change: "+2.3%", icon: Flag },
  ]

  const transactions = [
    {
      id: "TXN001",
      user: "Hamza Ahmed",
      userId: "USR001",
      type: "deposit",
      asset: "BTC",
      amount: "+1.0000",
      value: "+Rs 2,261,500",
      status: "completed",
      timestamp: "2024-01-15 14:30:25",
      fee: "Rs 125",
      hash: "0x1234...5678",
      riskLevel: "low",
      flagged: false,
      network: "Bitcoin",
      confirmations: 6,
      fromAddress: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
      toAddress: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    },
    {
      id: "TXN002",
      user: "Hamza Ahmad",
      userId: "USR002",
      type: "withdraw",
      asset: "USDC",
      amount: "-500.00",
      value: "-Rs 25,000",
      status: "pending",
      timestamp: "2024-01-15 12:15:10",
      fee: "Rs 50",
      hash: "0x2345...6789",
      riskLevel: "medium",
      flagged: true,
      network: "Ethereum",
      confirmations: 0,
      fromAddress: "0x742d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      toAddress: "0x123d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
    },
    {
      id: "TXN003",
      user: "Madiha Akram",
      userId: "USR003",
      type: "transfer",
      asset: "ETH",
      amount: "-0.5000",
      value: "-Rs 64,025",
      status: "failed",
      timestamp: "2024-01-14 18:45:33",
      fee: "Rs 260",
      hash: "0x3456...7890",
      riskLevel: "high",
      flagged: true,
      network: "Ethereum",
      confirmations: 0,
      fromAddress: "0x456d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      toAddress: "0x789d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      failureReason: "Insufficient gas fee",
    },
  ]

  const pendingApprovals = [
    {
      id: "APP001",
      user: "John Doe",
      type: "Large Withdrawal",
      amount: "Rs 750,000",
      asset: "BTC",
      reason: "Amount exceeds daily limit",
      timestamp: "2024-01-15 16:30:00",
      priority: "high",
      autoApprovalEligible: false,
    },
    {
      id: "APP002",
      user: "Jane Smith",
      type: "Suspicious Activity",
      amount: "Rs 125,000",
      asset: "ETH",
      reason: "Multiple rapid transactions",
      timestamp: "2024-01-15 15:45:00",
      priority: "medium",
      autoApprovalEligible: false,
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
        return <Coins className="h-5 w-5 text-purple-600" />
      case "swap":
        return <TrendingUp className="h-5 w-5 text-orange-600" />
      default:
        return <CreditCard className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      case "cancelled":
        return <Badge variant="outline">Cancelled</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
      case "high":
        return <Badge variant="destructive">High</Badge>
      default:
        return <Badge variant="outline">{risk}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Transaction Management</h1>
          <p className="text-gray-600 mt-1">Monitor, approve, and manage all platform transactions</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Activity className="h-4 w-4 mr-2" />
            Real-time Monitor
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {transactionStats.map((stat, index) => (
          <Card key={index} className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.change.startsWith("+") ? "text-green-600" : "text-red-600"}>{stat.change}</span>{" "}
                from yesterday
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Transactions</TabsTrigger>
          <TabsTrigger value="pending">Pending Approval</TabsTrigger>
          <TabsTrigger value="flagged">Flagged</TabsTrigger>
          <TabsTrigger value="failed">Failed</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Transaction History
              </CardTitle>
              <CardDescription>Complete transaction log with advanced filtering</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by transaction ID, user, or hash..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="deposit">Deposit</SelectItem>
                    <SelectItem value="withdraw">Withdraw</SelectItem>
                    <SelectItem value="transfer">Transfer</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>

              {/* Transaction List */}
              <div className="space-y-4">
                {transactions.map((tx) => (
                  <div key={tx.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                          {getTransactionIcon(tx.type)}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium">#{tx.id}</h3>
                            {tx.flagged && <Flag className="h-4 w-4 text-red-500" />}
                            {getStatusBadge(tx.status)}
                            {getRiskBadge(tx.riskLevel)}
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>{tx.user}</span>
                            <span>•</span>
                            <span className="capitalize">{tx.type}</span>
                            <span>•</span>
                            <span>{tx.asset}</span>
                            <span>•</span>
                            <span>{tx.network}</span>
                          </div>
                          <div className="text-sm text-gray-500">
                            {tx.timestamp} • Confirmations: {tx.confirmations}
                          </div>
                          {tx.failureReason && <div className="text-sm text-red-600">Failure: {tx.failureReason}</div>}
                          <div className="text-xs text-gray-400 font-mono">Hash: {tx.hash}</div>
                        </div>
                      </div>

                      <div className="text-right space-y-2">
                        <div className="text-lg font-bold">{tx.amount}</div>
                        <div className="text-sm text-gray-600">{tx.value}</div>
                        <div className="text-xs text-gray-500">Fee: {tx.fee}</div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button size="sm" variant="outline">
                                <MoreHorizontal className="h-3 w-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-3 w-3 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Flag className="h-3 w-3 mr-2" />
                                Flag Transaction
                              </DropdownMenuItem>
                              {tx.status === "pending" && (
                                <>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem className="text-green-600">
                                    <CheckCircle className="h-3 w-3 mr-2" />
                                    Approve
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="text-red-600">
                                    <XCircle className="h-3 w-3 mr-2" />
                                    Reject
                                  </DropdownMenuItem>
                                </>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Pending Approvals
              </CardTitle>
              <CardDescription>Transactions requiring manual review and approval</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((approval) => (
                  <div key={approval.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                          <AlertTriangle className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <p className="font-medium">{approval.user}</p>
                            {getPriorityBadge(approval.priority)}
                          </div>
                          <p className="text-sm text-gray-600">{approval.type}</p>
                          <p className="text-sm text-gray-500">{approval.reason}</p>
                          <p className="text-xs text-gray-400">{approval.timestamp}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-lg">{approval.amount}</p>
                        <p className="text-sm text-gray-600">{approval.asset}</p>
                        <div className="flex space-x-2 mt-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="h-3 w-3 mr-1" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flagged" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Flag className="h-5 w-5 mr-2 text-red-600" />
                Flagged Transactions
              </CardTitle>
              <CardDescription>Transactions flagged for suspicious activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions
                  .filter((tx) => tx.flagged)
                  .map((tx) => (
                    <div key={tx.id} className="p-4 border-l-4 border-l-red-500 bg-red-50 rounded">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                            <Flag className="h-5 w-5 text-red-600" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <p className="font-medium">#{tx.id}</p>
                              {getRiskBadge(tx.riskLevel)}
                            </div>
                            <p className="text-sm text-gray-600">
                              {tx.user} • {tx.type} • {tx.asset}
                            </p>
                            <p className="text-xs text-gray-500">{tx.timestamp}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{tx.amount}</p>
                          <p className="text-sm text-gray-600">{tx.value}</p>
                          <div className="flex space-x-2 mt-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3 mr-1" />
                              Investigate
                            </Button>
                            <Button size="sm">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Clear Flag
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="failed" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <XCircle className="h-5 w-5 mr-2 text-red-600" />
                Failed Transactions
              </CardTitle>
              <CardDescription>Transactions that failed to process</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions
                  .filter((tx) => tx.status === "failed")
                  .map((tx) => (
                    <div key={tx.id} className="p-4 border-l-4 border-l-red-500 bg-red-50 rounded">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                            <XCircle className="h-5 w-5 text-red-600" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <p className="font-medium">#{tx.id}</p>
                              {getStatusBadge(tx.status)}
                            </div>
                            <p className="text-sm text-gray-600">
                              {tx.user} • {tx.type} • {tx.asset}
                            </p>
                            <p className="text-sm text-red-600">Reason: {tx.failureReason}</p>
                            <p className="text-xs text-gray-500">{tx.timestamp}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{tx.amount}</p>
                          <p className="text-sm text-gray-600">{tx.value}</p>
                          <div className="flex space-x-2 mt-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3 mr-1" />
                              Analyze
                            </Button>
                            <Button size="sm">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Retry
                            </Button>
                          </div>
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
