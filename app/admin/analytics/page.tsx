"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, TrendingUp, Users, Activity, Download, PieChart, LineChart } from "lucide-react"

export default function AdminAnalyticsPage() {
  const platformMetrics = [
    { title: "Total Users", value: "247", change: "+12", trend: "up" },
    { title: "Active Users (30d)", value: "189", change: "+8", trend: "up" },
    { title: "Total Volume", value: "Rs 12,570", change: "+15.3%", trend: "up" },
    { title: "Revenue", value: "Rs 2,100", change: "+22.1%", trend: "up" },
  ]

  const transactionMetrics = [
    { type: "Deposits", count: "456", volume: "Rs 4,520", avgSize: "Rs 184" },
    { type: "Withdrawals", count: "389", volume: "Rs 3,210", avgSize: "Rs 169" },
    { type: "Transfers", count: "621", volume: "Rs 2,870", avgSize: "Rs 83" },
    { type: "Stakes", count: "67", volume: "Rs 1,970", avgSize: "Rs 347" },
  ]

  const topAssets = [
    { asset: "Bitcoin", symbol: "BTC", volume: "Rs 5,230", percentage: "41.6%" },
    { asset: "Ethereum", symbol: "ETH", volume: "Rs 3,810", percentage: "30.3%" },
    { asset: "USDC", symbol: "USDC", volume: "Rs 2,240", percentage: "17.8%" },
    { asset: "Chainlink", symbol: "LINK", volume: "Rs 1,290", percentage: "10.3%" },
  ]

  const userGrowth = [
    { month: "Jan", users: 247, active: 189, revenue: 2100 },
    { month: "Dec", users: 235, active: 178, revenue: 1720 },
    { month: "Nov", users: 198, active: 156, revenue: 1450 },
    { month: "Oct", users: 167, active: 134, revenue: 1280 },
  ]

  const revenueBreakdown = [
    { source: "Transaction Fees", amount: "Rs 1,250", percentage: "59.5%" },
    { source: "Staking Fees", amount: "Rs 420", percentage: "20.0%" },
    { source: "Lending Fees", amount: "Rs 315", percentage: "15.0%" },
    { source: "Other", amount: "Rs 115", percentage: "5.5%" },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 mt-2">Platform performance and business intelligence</p>
          </div>
          <div className="flex space-x-2">
            <Select defaultValue="30d">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {platformMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{metric.change}</span> from last period
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="assets">Assets</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Growth Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>User Growth</CardTitle>
                <CardDescription>Total and active users over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                  <div className="text-center">
                    <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">User Growth Chart</p>
                    <p className="text-sm text-gray-400">Chart visualization would go here</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Transaction Volume Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Transaction Volume</CardTitle>
                <CardDescription>Daily transaction volume trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Volume Chart</p>
                    <p className="text-sm text-gray-400">Chart visualization would go here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Assets */}
          <Card>
            <CardHeader>
              <CardTitle>Top Assets by Volume</CardTitle>
              <CardDescription>Most traded cryptocurrencies on the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topAssets.map((asset, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="font-medium text-sm">{asset.symbol}</span>
                      </div>
                      <div>
                        <p className="font-medium">{asset.asset}</p>
                        <p className="text-sm text-gray-600">{asset.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{asset.volume}</p>
                      <Badge variant="outline">{asset.percentage}</Badge>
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
              <CardTitle>Transaction Analytics</CardTitle>
              <CardDescription>Detailed transaction metrics and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {transactionMetrics.map((metric, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <h4 className="font-medium text-lg">{metric.type}</h4>
                    <div className="mt-2 space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Count:</span>
                        <span className="font-medium">{metric.count}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Volume:</span>
                        <span className="font-medium">{metric.volume}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Avg Size:</span>
                        <span className="font-medium">{metric.avgSize}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Transaction Trends Chart Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle>Transaction Trends</CardTitle>
              <CardDescription>Transaction patterns over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-center">
                  <Activity className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Transaction Trends Chart</p>
                  <p className="text-sm text-gray-400">Chart visualization would go here</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Analytics</CardTitle>
              <CardDescription>User engagement and behavior metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">User Growth</h4>
                  {userGrowth.map((data, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border rounded">
                      <span className="font-medium">{data.month}</span>
                      <div className="text-right">
                        <p className="text-sm">{data.users} total</p>
                        <p className="text-xs text-gray-600">{data.active} active</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="col-span-2">
                  <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                    <div className="text-center">
                      <Users className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">User Analytics Chart</p>
                      <p className="text-sm text-gray-400">Chart visualization would go here</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>Revenue breakdown and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-4">Revenue Sources</h4>
                  <div className="space-y-3">
                    {revenueBreakdown.map((source, index) => (
                      <div key={index} className="flex justify-between items-center p-3 border rounded">
                        <span className="font-medium">{source.source}</span>
                        <div className="text-right">
                          <p className="font-medium">{source.amount}</p>
                          <Badge variant="outline">{source.percentage}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                  <div className="text-center">
                    <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Revenue Distribution Chart</p>
                    <p className="text-sm text-gray-400">Chart visualization would go here</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assets" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Asset Analytics</CardTitle>
              <CardDescription>Cryptocurrency asset performance and distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-4">Asset Distribution</h4>
                    <div className="space-y-3">
                      {topAssets.map((asset, index) => (
                        <div key={index} className="flex justify-between items-center p-3 border rounded">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                              <span className="text-xs font-medium">{asset.symbol}</span>
                            </div>
                            <span className="font-medium">{asset.asset}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{asset.volume}</p>
                            <Badge variant="outline">{asset.percentage}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                    <div className="text-center">
                      <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Asset Distribution Chart</p>
                      <p className="text-sm text-gray-400">Chart visualization would go here</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
