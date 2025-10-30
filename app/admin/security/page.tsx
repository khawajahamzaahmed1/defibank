"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, AlertTriangle, Eye, Unlock, UserX, Activity, Globe, Key, Bell, Settings } from "lucide-react"

export default function AdminSecurityPage() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true)
  const [fraudDetectionEnabled, setFraudDetectionEnabled] = useState(true)
  const [autoSuspendEnabled, setAutoSuspendEnabled] = useState(false)

  const securityAlerts = [
    {
      id: "alert_001",
      type: "Suspicious Login",
      severity: "High",
      user: "Unknown User",
      details: "Multiple failed login attempts from IP: 192.168.1.100",
      timestamp: "2024-01-15 16:45:00",
      status: "Active",
      location: "Pakistan, Karachi",
    },
    {
      id: "alert_002",
      type: "Large Transaction",
      severity: "Medium",
      user: "Hamza Ahmed",
      details: "Withdrawal amount exceeds Rs500,000 threshold",
      timestamp: "2024-01-15 15:30:00",
      status: "Reviewed",
      location: "Pakistan, Lahore",
    },
    {
      id: "alert_003",
      type: "New Device Login",
      severity: "Low",
      user: "Hamza Ahmad",
      details: "Login from new device/browser",
      timestamp: "2024-01-15 14:20:00",
      status: "Active",
      location: "Pakistan, Islamabad",
    },
    {
      id: "alert_004",
      type: "API Rate Limit",
      severity: "Medium",
      user: "System",
      details: "API rate limit exceeded for IP: 203.135.45.67",
      timestamp: "2024-01-15 13:15:00",
      status: "Resolved",
      location: "Pakistan, Faisalabad",
    },
  ]

  const blockedIPs = [
    { ip: "192.168.1.100", reason: "Multiple failed attempts", blocked: "2024-01-15 16:45:00", country: "Unknown" },
    { ip: "203.135.45.67", reason: "API abuse", blocked: "2024-01-15 13:15:00", country: "Pakistan" },
    { ip: "10.0.0.1", reason: "Suspicious activity", blocked: "2024-01-14 20:30:00", country: "India" },
  ]

  const suspendedAccounts = [
    {
      user: "John Doe",
      email: "john.doe@email.com",
      reason: "Fraudulent activity",
      suspended: "2024-01-14 18:00:00",
      status: "Under Review",
    },
    {
      user: "Jane Smith",
      email: "jane.smith@email.com",
      reason: "AML violation",
      suspended: "2024-01-13 15:30:00",
      status: "Permanent",
    },
  ]

  const systemLogs = [
    {
      timestamp: "2024-01-15 16:45:23",
      event: "Failed Login Attempt",
      user: "admin@defibank.com",
      ip: "192.168.1.50",
      details: "Invalid password",
    },
    {
      timestamp: "2024-01-15 16:30:15",
      event: "User Account Suspended",
      user: "Hamza Ahmad",
      ip: "203.135.45.100",
      details: "Manual suspension by admin",
    },
    {
      timestamp: "2024-01-15 16:15:42",
      event: "Large Transaction Alert",
      user: "Hamza Ahmed",
      ip: "192.168.1.75",
      details: "Withdrawal: Rs750,000",
    },
  ]

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "High":
        return <Badge variant="destructive">High</Badge>
      case "Medium":
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Medium
          </Badge>
        )
      case "Low":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Low
          </Badge>
        )
      default:
        return <Badge variant="outline">{severity}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge variant="destructive">Active</Badge>
      case "Reviewed":
        return <Badge variant="default">Reviewed</Badge>
      case "Resolved":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Resolved
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Security Management</h1>
        <p className="text-gray-600 mt-2">Monitor and manage platform security</p>
      </div>

      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{securityAlerts.filter((a) => a.status === "Active").length}</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocked IPs</CardTitle>
            <Shield className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{blockedIPs.length}</div>
            <p className="text-xs text-muted-foreground">Currently blocked</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suspended Accounts</CardTitle>
            <UserX className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{suspendedAccounts.length}</div>
            <p className="text-xs text-muted-foreground">Under review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Score</CardTitle>
            <Shield className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">Overall security</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="alerts" className="space-y-6">
        <TabsList>
          <TabsTrigger value="alerts">Security Alerts</TabsTrigger>
          <TabsTrigger value="settings">Security Settings</TabsTrigger>
          <TabsTrigger value="blocked">Blocked IPs</TabsTrigger>
          <TabsTrigger value="suspended">Suspended Accounts</TabsTrigger>
          <TabsTrigger value="logs">System Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Security Alerts</CardTitle>
              <CardDescription>Real-time security notifications and threats</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            alert.severity === "High"
                              ? "bg-red-100"
                              : alert.severity === "Medium"
                                ? "bg-yellow-100"
                                : "bg-blue-100"
                          }`}
                        >
                          <AlertTriangle
                            className={`h-5 w-5 ${
                              alert.severity === "High"
                                ? "text-red-600"
                                : alert.severity === "Medium"
                                  ? "text-yellow-600"
                                  : "text-blue-600"
                            }`}
                          />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <p className="font-medium">{alert.type}</p>
                            {getSeverityBadge(alert.severity)}
                            {getStatusBadge(alert.status)}
                          </div>
                          <p className="text-sm text-gray-600">{alert.user}</p>
                          <p className="text-sm text-gray-500">{alert.details}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-400 mt-1">
                            <span>{alert.timestamp}</span>
                            <span className="flex items-center">
                              <Globe className="h-3 w-3 mr-1" />
                              {alert.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        {alert.status === "Active" && <Button size="sm">Resolve</Button>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Configure platform security features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <Key className="h-4 w-4" />
                    <span className="font-medium">Two-Factor Authentication</span>
                  </div>
                  <p className="text-sm text-gray-600">Require 2FA for all admin accounts</p>
                </div>
                <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4" />
                    <span className="font-medium">Fraud Detection</span>
                  </div>
                  <p className="text-sm text-gray-600">Automatically detect suspicious activities</p>
                </div>
                <Switch checked={fraudDetectionEnabled} onCheckedChange={setFraudDetectionEnabled} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <UserX className="h-4 w-4" />
                    <span className="font-medium">Auto-Suspend Accounts</span>
                  </div>
                  <p className="text-sm text-gray-600">Automatically suspend suspicious accounts</p>
                </div>
                <Switch checked={autoSuspendEnabled} onCheckedChange={setAutoSuspendEnabled} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <Bell className="h-4 w-4" />
                    <span className="font-medium">Real-time Notifications</span>
                  </div>
                  <p className="text-sm text-gray-600">Send instant alerts for security events</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="pt-4 border-t">
                <Button className="mr-2">
                  <Settings className="h-4 w-4 mr-2" />
                  Advanced Settings
                </Button>
                <Button variant="outline">Reset to Defaults</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blocked" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Blocked IP Addresses</CardTitle>
              <CardDescription>Manage blocked IP addresses and ranges</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {blockedIPs.map((ip, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium font-mono">{ip.ip}</p>
                      <p className="text-sm text-gray-600">{ip.reason}</p>
                      <p className="text-xs text-gray-500">Blocked: {ip.blocked}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{ip.country}</p>
                      <div className="flex space-x-2 mt-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          Details
                        </Button>
                        <Button size="sm" variant="outline">
                          <Unlock className="h-3 w-3 mr-1" />
                          Unblock
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suspended" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Suspended Accounts</CardTitle>
              <CardDescription>Manage suspended user accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suspendedAccounts.map((account, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{account.user}</p>
                      <p className="text-sm text-gray-600">{account.email}</p>
                      <p className="text-sm text-gray-500">{account.reason}</p>
                      <p className="text-xs text-gray-400">Suspended: {account.suspended}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={account.status === "Permanent" ? "destructive" : "secondary"}>
                        {account.status}
                      </Badge>
                      <div className="flex space-x-2 mt-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          Review
                        </Button>
                        {account.status !== "Permanent" && (
                          <Button size="sm">
                            <Unlock className="h-3 w-3 mr-1" />
                            Restore
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Security Logs</CardTitle>
              <CardDescription>Detailed security event logs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {systemLogs.map((log, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border-l-4 border-blue-500 bg-gray-50 rounded"
                  >
                    <div className="flex items-center space-x-3">
                      <Activity className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium">{log.event}</p>
                        <p className="text-xs text-gray-600">
                          {log.user} - {log.details}
                        </p>
                      </div>
                    </div>
                    <div className="text-right text-xs text-gray-500">
                      <p>{log.timestamp}</p>
                      <p>{log.ip}</p>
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
