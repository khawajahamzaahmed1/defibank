"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Users,
  Activity,
  UserPlus,
  UserMinus,
  Globe,
  Smartphone,
  Monitor,
  Download,
  RefreshCw,
  BarChart3,
  LineChart,
} from "lucide-react"

export default function UserAnalyticsPage() {
  const userMetrics = [
    { title: "Total Users", value: "2,847", change: "+12.5%", trend: "up", icon: Users },
    { title: "Active Users (30d)", value: "1,923", change: "+8.2%", trend: "up", icon: Activity },
    { title: "New Registrations", value: "156", change: "+15.3%", trend: "up", icon: UserPlus },
    { title: "Churn Rate", value: "2.3%", change: "-0.5%", trend: "down", icon: UserMinus },
  ]

  const demographicData = [
    { country: "Pakistan", users: 1847, percentage: 64.9, growth: "+12%" },
    { country: "India", users: 423, percentage: 14.9, growth: "+8%" },
    { country: "Bangladesh", users: 287, percentage: 10.1, growth: "+15%" },
    { country: "UAE", users: 156, percentage: 5.5, growth: "+22%" },
    { country: "Others", users: 134, percentage: 4.6, growth: "+5%" },
  ]

  const deviceData = [
    { device: "Mobile", users: 1698, percentage: 59.7, icon: Smartphone },
    { device: "Desktop", users: 854, percentage: 30.0, icon: Monitor },
    { device: "Tablet", users: 295, percentage: 10.3, icon: Smartphone },
  ]

  const ageGroups = [
    { range: "18-25", users: 1139, percentage: 40.0, color: "bg-blue-500" },
    { range: "26-35", users: 854, percentage: 30.0, color: "bg-green-500" },
    { range: "36-45", users: 569, percentage: 20.0, color: "bg-yellow-500" },
    { range: "46-55", users: 228, percentage: 8.0, color: "bg-orange-500" },
    { range: "55+", users: 57, percentage: 2.0, color: "bg-red-500" },
  ]

  const userActivity = [
    { metric: "Daily Active Users", value: "1,234", target: "1,500", progress: 82 },
    { metric: "Weekly Active Users", value: "1,923", target: "2,200", progress: 87 },
    { metric: "Monthly Active Users", value: "2,456", target: "2,800", progress: 88 },
    { metric: "Session Duration", value: "12.5 min", target: "15 min", progress: 83 },
  ]

  const userJourney = [
    { stage: "Registration", users: 2847, conversion: 100, dropOff: 0 },
    { stage: "Email Verification", users: 2561, conversion: 90, dropOff: 286 },
    { stage: "KYC Submission", users: 2278, conversion: 80, dropOff: 283 },
    { stage: "KYC Approved", users: 1993, conversion: 70, dropOff: 285 },
    { stage: "First Deposit", users: 1424, conversion: 50, dropOff: 569 },
    { stage: "Active User", users: 1139, conversion: 40, dropOff: 285 },
  ]

  const cohortData = [
    { month: "Jan 2024", users: 234, retained30: 187, retained60: 156, retained90: 134 },
    { month: "Dec 2023", users: 198, retained30: 158, retained60: 134, retained90: 119 },
    { month: "Nov 2023", users: 167, retained30: 134, retained60: 112, retained90: 98 },
    { month: "Oct 2023", users: 145, retained30: 116, retained60: 98, retained90: 87 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Analytics</h1>
          <p className="text-gray-600 mt-1">Comprehensive user behavior and demographic insights</p>
        </div>
        <div className="flex space-x-3">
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
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {userMetrics.map((metric, index) => (
          <Card key={index} className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={metric.trend === "up" ? "text-green-600" : "text-red-600"}>{metric.change}</span> from
                last period
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="behavior">User Behavior</TabsTrigger>
          <TabsTrigger value="retention">Retention</TabsTrigger>
          <TabsTrigger value="journey">User Journey</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Growth Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>User Growth Trend</CardTitle>
                <CardDescription>Monthly user acquisition and growth</CardDescription>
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

            {/* User Activity */}
            <Card>
              <CardHeader>
                <CardTitle>User Activity Metrics</CardTitle>
                <CardDescription>Key engagement indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userActivity.map((activity, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{activity.metric}</span>
                        <span className="text-gray-600">
                          {activity.value} / {activity.target}
                        </span>
                      </div>
                      <Progress value={activity.progress} className="h-2" />
                      <div className="text-xs text-gray-500 text-right">{activity.progress}% of target</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Geographic Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Geographic Distribution
                </CardTitle>
                <CardDescription>Users by country</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {demographicData.map((country, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium">{country.country.slice(0, 2).toUpperCase()}</span>
                        </div>
                        <div>
                          <p className="font-medium">{country.country}</p>
                          <p className="text-sm text-gray-600">{country.users.toLocaleString()} users</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{country.percentage}%</p>
                        <Badge variant="outline" className="text-xs">
                          {country.growth}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Device Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Device Usage</CardTitle>
                <CardDescription>User device preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {deviceData.map((device, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <device.icon className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{device.device}</p>
                          <p className="text-sm text-gray-600">{device.users.toLocaleString()} users</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{device.percentage}%</p>
                        <Progress value={device.percentage} className="w-20 h-2 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Age Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Age Distribution</CardTitle>
              <CardDescription>User demographics by age group</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {ageGroups.map((group, index) => (
                  <div key={index} className="text-center p-4 border rounded-lg">
                    <div
                      className={`w-16 h-16 ${group.color} rounded-full mx-auto mb-2 flex items-center justify-center`}
                    >
                      <span className="text-white font-bold">{group.range}</span>
                    </div>
                    <p className="font-medium">{group.users.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">{group.percentage}%</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="behavior" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Behavior Chart */}
            <Card>
              <CardHeader>
                <CardTitle>User Engagement Patterns</CardTitle>
                <CardDescription>Daily and weekly activity patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Engagement Patterns Chart</p>
                    <p className="text-sm text-gray-400">Chart visualization would go here</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Feature Usage */}
            <Card>
              <CardHeader>
                <CardTitle>Feature Usage</CardTitle>
                <CardDescription>Most popular platform features</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                    <span className="font-medium">Portfolio Dashboard</span>
                    <span className="text-blue-600 font-bold">89%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                    <span className="font-medium">Trading</span>
                    <span className="text-green-600 font-bold">76%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded">
                    <span className="font-medium">Staking</span>
                    <span className="text-purple-600 font-bold">54%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                    <span className="font-medium">DeFi Lending</span>
                    <span className="text-orange-600 font-bold">32%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="retention" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Retention Cohorts</CardTitle>
              <CardDescription>User retention rates by registration month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Cohort</th>
                      <th className="text-right p-2">Users</th>
                      <th className="text-right p-2">30 Days</th>
                      <th className="text-right p-2">60 Days</th>
                      <th className="text-right p-2">90 Days</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cohortData.map((cohort, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-2 font-medium">{cohort.month}</td>
                        <td className="p-2 text-right">{cohort.users}</td>
                        <td className="p-2 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <span>{cohort.retained30}</span>
                            <span className="text-xs text-gray-500">
                              ({Math.round((cohort.retained30 / cohort.users) * 100)}%)
                            </span>
                          </div>
                        </td>
                        <td className="p-2 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <span>{cohort.retained60}</span>
                            <span className="text-xs text-gray-500">
                              ({Math.round((cohort.retained60 / cohort.users) * 100)}%)
                            </span>
                          </div>
                        </td>
                        <td className="p-2 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <span>{cohort.retained90}</span>
                            <span className="text-xs text-gray-500">
                              ({Math.round((cohort.retained90 / cohort.users) * 100)}%)
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="journey" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Journey Funnel</CardTitle>
              <CardDescription>User progression through onboarding stages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userJourney.map((stage, index) => (
                  <div key={index} className="relative">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium">{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium">{stage.stage}</p>
                          <p className="text-sm text-gray-600">{stage.users.toLocaleString()} users</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{stage.conversion}%</p>
                        {stage.dropOff > 0 && <p className="text-sm text-red-600">-{stage.dropOff} dropped off</p>}
                      </div>
                    </div>
                    <div className="mt-2">
                      <Progress value={stage.conversion} className="h-2" />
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
