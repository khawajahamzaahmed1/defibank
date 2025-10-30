"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Server,
  Activity,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  BarChart3,
  Zap,
  Globe,
  Shield,
} from "lucide-react"

export default function SystemStatusPage() {
  const [refreshing, setRefreshing] = useState(false)

  const systemServices = [
    {
      name: "API Gateway",
      status: "healthy",
      uptime: "99.9%",
      responseTime: "45ms",
      requests: "1,247/min",
      cpu: 34,
      memory: 56,
      description: "Main API endpoint handling all client requests",
    },
    {
      name: "Database Cluster",
      status: "healthy",
      uptime: "99.8%",
      responseTime: "12ms",
      requests: "2,847/min",
      cpu: 67,
      memory: 78,
      description: "Primary PostgreSQL cluster with read replicas",
    },
    {
      name: "Redis Cache",
      status: "healthy",
      uptime: "99.9%",
      responseTime: "2ms",
      requests: "5,247/min",
      cpu: 23,
      memory: 45,
      description: "In-memory cache for session and data caching",
    },
    {
      name: "Blockchain Node",
      status: "warning",
      uptime: "98.2%",
      responseTime: "234ms",
      requests: "156/min",
      cpu: 89,
      memory: 67,
      description: "Ethereum full node for blockchain interactions",
    },
    {
      name: "Message Queue",
      status: "healthy",
      uptime: "99.7%",
      responseTime: "8ms",
      requests: "847/min",
      cpu: 45,
      memory: 34,
      description: "RabbitMQ for async task processing",
    },
    {
      name: "File Storage",
      status: "healthy",
      uptime: "99.9%",
      responseTime: "67ms",
      requests: "234/min",
      cpu: 12,
      memory: 23,
      description: "S3-compatible storage for documents and media",
    },
  ]

  const infrastructureMetrics = [
    { name: "Load Balancer", status: "healthy", connections: "1,247", throughput: "2.3 GB/s" },
    { name: "CDN", status: "healthy", hitRate: "94.2%", bandwidth: "1.8 GB/s" },
    { name: "Firewall", status: "healthy", blocked: "156", allowed: "12,847" },
    { name: "Monitoring", status: "healthy", alerts: "3", checks: "847" },
  ]

  const securityStatus = [
    { component: "SSL Certificates", status: "valid", expires: "89 days", grade: "A+" },
    { component: "Security Headers", status: "configured", score: "95/100", grade: "A" },
    { component: "Vulnerability Scan", status: "clean", lastScan: "2 hours ago", issues: "0" },
    { component: "Access Control", status: "active", policies: "23", violations: "0" },
  ]

  const performanceMetrics = [
    { metric: "CPU Usage", value: 45, threshold: 80, status: "good" },
    { metric: "Memory Usage", value: 67, threshold: 85, status: "good" },
    { metric: "Disk Usage", value: 34, threshold: 90, status: "good" },
    { metric: "Network I/O", value: 23, threshold: 75, status: "good" },
  ]

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 2000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
      case "valid":
      case "configured":
      case "clean":
      case "active":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "critical":
      case "error":
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Activity className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
      case "valid":
      case "configured":
      case "clean":
      case "active":
        return "text-green-600"
      case "warning":
        return "text-yellow-600"
      case "critical":
      case "error":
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
          <h1 className="text-3xl font-bold text-gray-900">System Status</h1>
          <p className="text-gray-600 mt-1">Real-time system health and performance monitoring</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <BarChart3 className="h-4 w-4 mr-2" />
            View Metrics
          </Button>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Operational</div>
            <p className="text-xs text-gray-600">All systems running normally</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Uptime</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.8%</div>
            <p className="text-xs text-gray-600">Last 30 days</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45ms</div>
            <p className="text-xs text-gray-600">Average API response</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-gray-600">Require attention</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="services" className="space-y-4">
        <TabsList>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="infrastructure">Infrastructure</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="services" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Server className="h-5 w-5 mr-2" />
                System Services
              </CardTitle>
              <CardDescription>Status and metrics for all platform services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {systemServices.map((service, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(service.status)}
                        <h4 className="font-medium">{service.name}</h4>
                      </div>
                      <Badge variant={service.status === "healthy" ? "default" : "secondary"}>{service.status}</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{service.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Uptime</p>
                        <p className="font-medium">{service.uptime}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Response Time</p>
                        <p className="font-medium">{service.responseTime}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Requests/min</p>
                        <p className="font-medium">{service.requests}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Resources</p>
                        <div className="flex space-x-2">
                          <span className="text-xs">CPU: {service.cpu}%</span>
                          <span className="text-xs">RAM: {service.memory}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span>CPU Usage</span>
                        <span>{service.cpu}%</span>
                      </div>
                      <Progress value={service.cpu} className="h-2" />
                      <div className="flex items-center justify-between text-xs">
                        <span>Memory Usage</span>
                        <span>{service.memory}%</span>
                      </div>
                      <Progress value={service.memory} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="infrastructure" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                Infrastructure Components
              </CardTitle>
              <CardDescription>Network and infrastructure status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {infrastructureMetrics.map((component, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(component.status)}
                        <h4 className="font-medium">{component.name}</h4>
                      </div>
                      <Badge variant="default">{component.status}</Badge>
                    </div>
                    <div className="space-y-2 text-sm">
                      {Object.entries(component)
                        .filter(([key]) => !["name", "status"].includes(key))
                        .map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, " $1")}:</span>
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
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
              <CardDescription>System performance and resource utilization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {performanceMetrics.map((metric, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{metric.metric}</h4>
                      <Badge variant={metric.status === "good" ? "default" : "destructive"}>{metric.value}%</Badge>
                    </div>
                    <Progress value={metric.value} className="h-3 mb-2" />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Current: {metric.value}%</span>
                      <span>Threshold: {metric.threshold}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Security Status
              </CardTitle>
              <CardDescription>Security components and compliance status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {securityStatus.map((security, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(security.status)}
                        <h4 className="font-medium">{security.component}</h4>
                      </div>
                      <Badge variant="default">{security.status}</Badge>
                    </div>
                    <div className="space-y-2 text-sm">
                      {Object.entries(security)
                        .filter(([key]) => !["component", "status"].includes(key))
                        .map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, " $1")}:</span>
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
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
