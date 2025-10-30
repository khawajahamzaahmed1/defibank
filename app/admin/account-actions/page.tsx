"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Ban,
  Unlock,
  UserX,
  UserCheck,
  Shield,
  AlertTriangle,
  Search,
  Filter,
  Mail,
  Phone,
  Calendar,
  Activity,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
} from "lucide-react"

export default function AccountActionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [actionReason, setActionReason] = useState("")
  const [actionType, setActionType] = useState("")

  const users = [
    {
      id: "USR001",
      name: "Hamza Ahmed",
      email: "hamzakhaw12@gmail.com",
      phone: "+92 300 1234567",
      status: "active",
      balance: "Rs 2,965",
      joined: "2024-01-15",
      lastActive: "2 hours ago",
      riskLevel: "low",
      kycStatus: "verified",
      violations: 0,
      warnings: 1,
    },
    {
      id: "USR002",
      name: "John Doe",
      email: "john.doe@email.com",
      phone: "+92 321 9876543",
      status: "suspended",
      balance: "Rs 8,450",
      joined: "2024-01-10",
      lastActive: "1 week ago",
      riskLevel: "high",
      kycStatus: "verified",
      violations: 2,
      warnings: 3,
      suspensionReason: "Suspicious transaction patterns",
      suspendedBy: "Admin",
      suspendedDate: "2024-01-14",
    },
    {
      id: "USR003",
      name: "Jane Smith",
      email: "jane.smith@email.com",
      phone: "+92 333 5555555",
      status: "banned",
      balance: "Rs 0",
      joined: "2024-01-05",
      lastActive: "2 weeks ago",
      riskLevel: "critical",
      kycStatus: "rejected",
      violations: 5,
      warnings: 8,
      banReason: "Multiple AML violations",
      bannedBy: "Compliance Team",
      bannedDate: "2024-01-12",
    },
  ]

  const recentActions = [
    {
      id: "ACT001",
      user: "John Doe",
      action: "Account Suspended",
      reason: "Suspicious transaction patterns",
      performedBy: "Admin",
      timestamp: "2024-01-14 15:30:00",
      severity: "high",
    },
    {
      id: "ACT002",
      user: "Jane Smith",
      action: "Account Banned",
      reason: "Multiple AML violations",
      performedBy: "Compliance Team",
      timestamp: "2024-01-12 10:45:00",
      severity: "critical",
    },
    {
      id: "ACT003",
      user: "Bob Wilson",
      action: "Warning Issued",
      reason: "Large transaction without notification",
      performedBy: "Risk Team",
      timestamp: "2024-01-11 14:20:00",
      severity: "medium",
    },
  ]

  const actionStats = [
    { title: "Active Users", value: "2,456", change: "+12", icon: UserCheck },
    { title: "Suspended", value: "23", change: "+3", icon: Ban },
    { title: "Banned", value: "8", change: "+1", icon: UserX },
    { title: "Under Review", value: "15", change: "-2", icon: AlertTriangle },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "suspended":
        return <Badge variant="destructive">Suspended</Badge>
      case "banned":
        return <Badge className="bg-red-100 text-red-800">Banned</Badge>
      case "under_review":
        return <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "low":
        return <Badge className="bg-green-100 text-green-800">Low Risk</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium Risk</Badge>
      case "high":
        return <Badge variant="destructive">High Risk</Badge>
      case "critical":
        return <Badge className="bg-red-100 text-red-800">Critical Risk</Badge>
      default:
        return <Badge variant="outline">{risk}</Badge>
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "low":
      case "medium":
        return <Badge variant="secondary">{severity}</Badge>
      case "high":
        return <Badge className="bg-orange-100 text-orange-800">{severity}</Badge>
      case "critical":
        return <Badge variant="destructive">{severity}</Badge>
      default:
        return <Badge variant="outline">{severity}</Badge>
    }
  }

  const handleAccountAction = (userId: string, action: string, reason: string) => {
    console.log(`Performing ${action} on user ${userId}. Reason: ${reason}`)
    // Implementation for account actions
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Account Actions</h1>
          <p className="text-gray-600 mt-1">Manage user account status and perform administrative actions</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Shield className="h-4 w-4 mr-2" />
            Bulk Actions
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {actionStats.map((stat, index) => (
          <Card key={index} className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="suspended">Suspended Accounts</TabsTrigger>
          <TabsTrigger value="banned">Banned Accounts</TabsTrigger>
          <TabsTrigger value="history">Action History</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCheck className="h-5 w-5 mr-2" />
                User Account Management
              </CardTitle>
              <CardDescription>Perform administrative actions on user accounts</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Search and Filters */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search users by name, email, or ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="banned">Banned</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Risk Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Risk</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>

              {/* User List */}
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium text-md">{user.name}</h3>
                            <span className="text-sm text-gray-500">#{user.id}</span>
                            {getStatusBadge(user.status)}
                            {getRiskBadge(user.riskLevel)}
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Mail className="h-3 w-3" />
                              <span>{user.email}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Phone className="h-3 w-3" />
                              <span>{user.phone}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>Joined: {user.joined}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Activity className="h-3 w-3" />
                              <span>Last active: {user.lastActive}</span>
                            </div>
                          </div>
                          <div className="text-sm text-gray-500">
                            Violations: {user.violations} | Warnings: {user.warnings}
                          </div>
                          {user.suspensionReason && (
                            <div className="text-sm text-red-600">Suspended: {user.suspensionReason}</div>
                          )}
                          {user.banReason && <div className="text-sm text-red-600">Banned: {user.banReason}</div>}
                        </div>
                      </div>

                      <div className="text-right space-y-2">
                        <div className="text-lg font-bold">{user.balance}</div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline" onClick={() => setSelectedUser(user)}>
                                <Edit className="h-3 w-3 mr-1" />
                                Actions
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Account Actions - {user.name}</DialogTitle>
                                <DialogDescription>
                                  Perform administrative actions on this user account
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <label className="text-sm font-medium">Action Type</label>
                                  <Select value={actionType} onValueChange={setActionType}>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select action" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="suspend">Suspend Account</SelectItem>
                                      <SelectItem value="unsuspend">Unsuspend Account</SelectItem>
                                      <SelectItem value="ban">Ban Account</SelectItem>
                                      <SelectItem value="unban">Unban Account</SelectItem>
                                      <SelectItem value="warning">Issue Warning</SelectItem>
                                      <SelectItem value="reset_password">Reset Password</SelectItem>
                                      <SelectItem value="freeze_funds">Freeze Funds</SelectItem>
                                      <SelectItem value="unfreeze_funds">Unfreeze Funds</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Reason</label>
                                  <Textarea
                                    placeholder="Enter reason for this action..."
                                    value={actionReason}
                                    onChange={(e) => setActionReason(e.target.value)}
                                    rows={3}
                                  />
                                </div>
                                <div className="flex justify-end space-x-2">
                                  <Button variant="outline">Cancel</Button>
                                  <Button
                                    onClick={() => handleAccountAction(user.id, actionType, actionReason)}
                                    className="bg-red-600 hover:bg-red-700"
                                  >
                                    Confirm Action
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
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
              <CardTitle className="flex items-center">
                <Ban className="h-5 w-5 mr-2 text-orange-600" />
                Suspended Accounts
              </CardTitle>
              <CardDescription>Accounts that are currently suspended</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users
                  .filter((user) => user.status === "suspended")
                  .map((user) => (
                    <div key={user.id} className="p-4 border-l-4 border-l-orange-500 bg-orange-50 rounded">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{user.name}</h4>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <p className="text-sm text-orange-600">Reason: {user.suspensionReason}</p>
                          <p className="text-xs text-gray-500">
                            Suspended by {user.suspendedBy} on {user.suspendedDate}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            Review
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <Unlock className="h-3 w-3 mr-1" />
                            Unsuspend
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="banned" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserX className="h-5 w-5 mr-2 text-red-600" />
                Banned Accounts
              </CardTitle>
              <CardDescription>Permanently banned user accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users
                  .filter((user) => user.status === "banned")
                  .map((user) => (
                    <div key={user.id} className="p-4 border-l-4 border-l-red-500 bg-red-50 rounded">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{user.name}</h4>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <p className="text-sm text-red-600">Reason: {user.banReason}</p>
                          <p className="text-xs text-gray-500">
                            Banned by {user.bannedBy} on {user.bannedDate}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            Review
                          </Button>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="h-3 w-3 mr-1" />
                            Delete Account
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                Action History
              </CardTitle>
              <CardDescription>Recent administrative actions performed on user accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActions.map((action) => (
                  <div key={action.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            action.severity === "critical"
                              ? "bg-red-100"
                              : action.severity === "high"
                                ? "bg-orange-100"
                                : "bg-yellow-100"
                          }`}
                        >
                          <AlertTriangle
                            className={`h-5 w-5 ${
                              action.severity === "critical"
                                ? "text-red-600"
                                : action.severity === "high"
                                  ? "text-orange-600"
                                  : "text-yellow-600"
                            }`}
                          />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <p className="font-medium">{action.user}</p>
                            {getSeverityBadge(action.severity)}
                          </div>
                          <p className="text-sm text-gray-600">{action.action}</p>
                          <p className="text-sm text-gray-500">Reason: {action.reason}</p>
                          <p className="text-xs text-gray-400">
                            Performed by {action.performedBy} on {action.timestamp}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        Details
                      </Button>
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
