"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  DollarSign,
  Activity,
  AlertTriangle,
  Server,
  Cpu,
  HardDrive,
  Shield,
  TrendingUp,
  TrendingDown,
  Eye,
  RefreshCw,
  Download,
  Bell,
  Zap,
  Globe,
} from "lucide-react"

export default function AdminDashboard() {
  const systemMetrics = [
    { title: "Total Users", value: "247", change: "+12", trend: "up", icon: Users, color: "text-blue-600" },
    {
      title: "Platform TVL",
      value: "Rs 14,500",
      change: "+8.2%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "24h Volume",
      value: "Rs 3,250",
      change: "+15.3%",
      trend: "up",
      icon: Activity,
      color: "text-purple-600",
    },
    { title: "Active Alerts", value: "3", change: "-1", trend: "down", icon: AlertTriangle, color: "text-red-600" },
  ]

  const serverMetrics = [
    { name: "API Server", status: "healthy", cpu: 45, memory: 62, uptime: "99.9%" },
    { name: "Database", status: "healthy", cpu: 32, memory: 78, uptime: "99.8%" },
    { name: "Blockchain Node", status: "warning", cpu: 89, memory: 45, uptime: "98.2%" },
    { name: "Cache Server", status: "healthy", cpu: 23, memory: 34, uptime: "99.9%" },
  ]

  const recentActivities = [
    {
      type: "user_registration",
      message: "New user registered: hamza.ahmed@email.com",
      timestamp: "2 minutes ago",
      severity: "info",
    },
    {
      type: "large_transaction",
      message: "Large withdrawal detected: Rs 8,500 by user ID 247",
      timestamp: "5 minutes ago",
      severity: "warning",
    },
    {
      type: "security_alert",
      message: "Multiple failed login attempts from IP 192.168.1.100",
      timestamp: "8 minutes ago",
      severity: "critical",
    },
    {
      type: "system_update",
      message: "Database backup completed successfully",
      timestamp: "15 minutes ago",
      severity: "success",
    },
    {
      type: "compliance",
      message: "KYC verification completed for user ID 245",
      timestamp: "22 minutes ago",
      severity: "info",
    },
  ]

  const criticalAlerts = [
    {
      id: 1,
      title: "High CPU Usage",
      description: "Blockchain node CPU usage above 85%",
      severity: "critical",
      timestamp: "5 minutes ago",
    },
    {
      id: 2,
      title: "Suspicious Transaction Pattern",
      description: "Potential money laundering detected",
      severity: "high",
      timestamp: "12 minutes ago",
    },
    {
      id: 3,
      title: "API Rate Limit Exceeded",
      description: "Rate limit exceeded for IP 203.135.45.67",
      severity: "medium",
      timestamp: "18 minutes ago",
    },
  ]

  const networkStats = [
    { chain: "Bitcoin", status: "connected", blockHeight: "825,847", peers: 8, latency: "45ms" },
    { chain: "Ethereum", status: "connected", blockHeight: "18,847,392", peers: 12, latency: "32ms" },
    { chain: "Polygon", status: "syncing", blockHeight: "52,847,123", peers: 6, latency: "78ms" },
    { chain: "BSC", status: "connected", blockHeight: "35,123,847", peers: 9, latency: "28ms" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
      case "connected":
        return "text-green-600"
      case "warning":
      case "syncing":
        return "text-yellow-600"
      case "critical":
      case "error":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>
      case "high":
      case "warning":
        return <Badge className="bg-orange-100 text-orange-800">High</Badge>
      case "medium":
        return <Badge variant="secondary">Medium</Badge>
      case "success":
        return <Badge className="bg-green-100 text-green-800">Success</Badge>
      default:
        return <Badge variant="outline">Info</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Overview</h1>
          <p className="text-gray-600 mt-1">Real-time platform monitoring and management</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Bell className="h-4 w-4 mr-2" />
            View All Alerts
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {systemMetrics.map((metric, index) => (
          <Card key={index} className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className={`h-5 w-5 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
                )}
                <span className={metric.trend === "up" ? "text-green-600" : "text-red-600"}>{metric.change}</span>
                <span className="ml-1">from last period</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* System Health */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Server className="h-5 w-5 mr-2" />
                System Health Monitor
              </CardTitle>
              <CardDescription>Real-time server and service status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {serverMetrics.map((server, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          server.status === "healthy"
                            ? "bg-green-500"
                            : server.status === "warning"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                      />
                      <div>
                        <p className="font-medium">{server.name}</p>
                        <p className="text-sm text-gray-600">Uptime: {server.uptime}</p>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Cpu className="h-3 w-3" />
                          <span>CPU: {server.cpu}%</span>
                          <Progress value={server.cpu} className="w-16 h-2" />
                        </div>
                        <div className="flex items-center space-x-2">
                          <HardDrive className="h-3 w-3" />
                          <span>RAM: {server.memory}%</span>
                          <Progress value={server.memory} className="w-16 h-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Critical Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
              Critical Alerts
            </CardTitle>
            <CardDescription>Immediate attention required</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {criticalAlerts.map((alert) => (
                <div key={alert.id} className="p-3 border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium text-sm">{alert.title}</p>
                        {getSeverityBadge(alert.severity)}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{alert.description}</p>
                      <p className="text-xs text-gray-400 mt-1">{alert.timestamp}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      <Eye className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="activity" className="space-y-4">
        <TabsList>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="network">Network Status</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="security">Security Events</TabsTrigger>
        </TabsList>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                System Activity Feed
              </CardTitle>
              <CardDescription>Real-time platform events and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 border-l-4 border-l-blue-500 bg-gray-50 rounded"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium">{activity.message}</p>
                        {getSeverityBadge(activity.severity)}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="network" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                Blockchain Network Status
              </CardTitle>
              <CardDescription>Connected blockchain networks and node status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {networkStats.map((network, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{network.chain}</h4>
                      <Badge
                        variant={network.status === "connected" ? "default" : "secondary"}
                        className={getStatusColor(network.status)}
                      >
                        {network.status}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Block Height:</span>
                        <span className="font-mono">{network.blockHeight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Peers:</span>
                        <span>{network.peers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Latency:</span>
                        <span>{network.latency}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2" />
                Performance Metrics
              </CardTitle>
              <CardDescription>System performance and optimization data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">2.3s</div>
                  <p className="text-sm text-gray-600">Avg Response Time</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">99.9%</div>
                  <p className="text-sm text-gray-600">System Uptime</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">12</div>
                  <p className="text-sm text-gray-600">Requests/min</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Security Events
              </CardTitle>
              <CardDescription>Recent security incidents and monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 border-l-4 border-l-red-500 bg-red-50 rounded">
                  <p className="text-sm font-medium">Failed Login Attempts</p>
                  <p className="text-xs text-gray-600">15 failed attempts from IP 192.168.1.100 in last hour</p>
                  <p className="text-xs text-gray-400">2 minutes ago</p>
                </div>
                <div className="p-3 border-l-4 border-l-yellow-500 bg-yellow-50 rounded">
                  <p className="text-sm font-medium">Suspicious Transaction Pattern</p>
                  <p className="text-xs text-gray-600">Large volume transactions detected from user ID 247</p>
                  <p className="text-xs text-gray-400">8 minutes ago</p>
                </div>
                <div className="p-3 border-l-4 border-l-green-500 bg-green-50 rounded">
                  <p className="text-sm font-medium">Security Scan Completed</p>
                  <p className="text-xs text-gray-600">Daily security scan completed - no threats detected</p>
                  <p className="text-xs text-gray-400">1 hour ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
