"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Activity, AlertTriangle, Eye, Download, RefreshCw, Target, Globe, Shield } from "lucide-react"

export default function AdminInsightsPage() {
  const platformInsights = [
    {
      title: "Revenue Growth",
      value: "Rs 2.1M",
      change: "+22.1%",
      trend: "up",
      description: "Monthly recurring revenue",
      target: "Rs 2.5M",
      progress: 84,
    },
    {
      title: "User Acquisition",
      value: "1,247",
      change: "+12.5%",
      trend: "up",
      description: "New users this month",
      target: "1,500",
      progress: 83,
    },
    {
      title: "Transaction Volume",
      value: "Rs 125.7M",
      change: "+15.3%",
      trend: "up",
      description: "24h trading volume",
      target: "Rs 150M",
      progress: 84,
    },
    {
      title: "Platform TVL",
      value: "Rs 2.4B",
      change: "+8.2%",
      trend: "up",
      description: "Total value locked",
      target: "Rs 3B",
      progress: 80,
    },
  ]

  const businessMetrics = [
    { metric: "Customer Acquisition Cost", value: "Rs 1,250", benchmark: "Rs 1,500", status: "good" },
    { metric: "Customer Lifetime Value", value: "Rs 45,000", benchmark: "Rs 35,000", status: "excellent" },
    { metric: "Monthly Churn Rate", value: "2.3%", benchmark: "5%", status: "good" },
    { metric: "Net Promoter Score", value: "72", benchmark: "50", status: "excellent" },
  ]

  const riskMetrics = [
    { category: "Credit Risk", score: 85, status: "low", trend: "+2%" },
    { category: "Operational Risk", score: 92, status: "low", trend: "+1%" },
    { category: "Market Risk", score: 78, status: "medium", trend: "-3%" },
    { category: "Liquidity Risk", score: 88, status: "low", trend: "+5%" },
  ]

  const complianceMetrics = [
    { requirement: "KYC Completion Rate", value: "94.2%", target: "95%", status: "warning" },
    { requirement: "AML Screening", value: "99.8%", target: "99.5%", status: "good" },
    { requirement: "Regulatory Reporting", value: "100%", target: "100%", status: "good" },
    { requirement: "Data Protection", value: "98.5%", target: "98%", status: "good" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "text-green-600 bg-green-100"
      case "good":
        return "text-blue-600 bg-blue-100"
      case "warning":
        return "text-yellow-600 bg-yellow-100"
      case "critical":
        return "text-red-600 bg-red-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const getRiskColor = (status: string) => {
    switch (status) {
      case "low":
        return "text-green-600"
      case "medium":
        return "text-yellow-600"
      case "high":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Business Insights</h1>
          <p className="text-gray-600 mt-1">Advanced analytics and business intelligence</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Eye className="h-4 w-4 mr-2" />
            Live Dashboard
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {platformInsights.map((insight, index) => (
          <Card key={index} className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">{insight.title}</CardTitle>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold">{insight.value}</span>
                <Badge variant="default" className="text-xs">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {insight.change}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600 mb-2">{insight.description}</p>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Target: {insight.target}</span>
                  <span>{insight.progress}%</span>
                </div>
                <Progress value={insight.progress} className="h-2" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="business" className="space-y-6">
        <TabsList>
          <TabsTrigger value="business">Business Metrics</TabsTrigger>
          <TabsTrigger value="risk">Risk Assessment</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="operational">Operational</TabsTrigger>
        </TabsList>

        <TabsContent value="business" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Business Performance
                </CardTitle>
                <CardDescription>Key business metrics and benchmarks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {businessMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{metric.metric}</p>
                        <p className="text-xs text-gray-600">Benchmark: {metric.benchmark}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{metric.value}</p>
                        <Badge className={getStatusColor(metric.status)}>{metric.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Insights</CardTitle>
                <CardDescription>Revenue breakdown and projections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-900">Monthly Recurring Revenue</h4>
                    <p className="text-2xl font-bold text-blue-600">Rs 2.1M</p>
                    <p className="text-sm text-blue-700">+22.1% from last month</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 border rounded">
                      <p className="text-sm text-gray-600">Transaction Fees</p>
                      <p className="font-bold">Rs 1.25M</p>
                      <p className="text-xs text-green-600">59.5%</p>
                    </div>
                    <div className="text-center p-3 border rounded">
                      <p className="text-sm text-gray-600">Staking Fees</p>
                      <p className="font-bold">Rs 420K</p>
                      <p className="text-xs text-green-600">20.0%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="risk" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Risk Assessment Dashboard
              </CardTitle>
              <CardDescription>Comprehensive risk monitoring and analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {riskMetrics.map((risk, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{risk.category}</h4>
                      <Badge className={getRiskColor(risk.status)}>{risk.status} risk</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Risk Score</span>
                        <span className="font-medium">{risk.score}/100</span>
                      </div>
                      <Progress value={risk.score} className="h-2" />
                      <p className="text-xs text-gray-600">Trend: {risk.trend} this month</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Compliance Monitoring
              </CardTitle>
              <CardDescription>Regulatory compliance and audit readiness</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceMetrics.map((compliance, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{compliance.requirement}</p>
                      <p className="text-sm text-gray-600">Target: {compliance.target}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{compliance.value}</p>
                      <Badge className={getStatusColor(compliance.status)}>{compliance.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="operational" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  System Performance
                </CardTitle>
                <CardDescription>Real-time operational metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                    <span className="font-medium">System Uptime</span>
                    <span className="text-green-600 font-bold">99.9%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                    <span className="font-medium">API Response Time</span>
                    <span className="text-blue-600 font-bold">45ms</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded">
                    <span className="font-medium">Active Users</span>
                    <span className="text-purple-600 font-bold">8,923</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Network Status
                </CardTitle>
                <CardDescription>Blockchain network health</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 border rounded">
                    <span className="text-sm">Bitcoin Network</span>
                    <Badge variant="default">Connected</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 border rounded">
                    <span className="text-sm">Ethereum Network</span>
                    <Badge variant="default">Connected</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 border rounded">
                    <span className="text-sm">Polygon Network</span>
                    <Badge variant="secondary">Syncing</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
