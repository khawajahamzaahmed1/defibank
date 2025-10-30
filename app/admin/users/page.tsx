"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Users,
  Search,
  Filter,
  Download,
  Plus,
  Eye,
  Edit,
  Ban,
  UserCheck,
  Mail,
  Phone,
  Calendar,
  Activity,
  MoreHorizontal,
  Shield,
  AlertTriangle,
} from "lucide-react"

export default function UserManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterRisk, setFilterRisk] = useState("all")

  const users = [
    {
      id: "USR001",
      name: "Hamza Ahmed",
      email: "hamzakhaw12@gmail.com",
      phone: "+92 300 1234567",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 2,965",
      joined: "2024-01-15",
      lastActive: "2 hours ago",
      transactions: 145,
      riskLevel: "low",
      country: "Pakistan",
      city: "Karachi",
      walletAddress: "0x742d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "premium",
      referrals: 5,
    },
    {
      id: "USR002",
      name: "Hamza Ahmad",
      email: "afaqahmed@gmail.com",
      phone: "+92 321 9876543",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 1,025",
      joined: "2024-01-14",
      lastActive: "1 day ago",
      transactions: 89,
      riskLevel: "low",
      country: "Pakistan",
      city: "Lahore",
      walletAddress: "0x123d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "standard",
      referrals: 2,
    },
    {
      id: "USR003",
      name: "Madiha Akram",
      email: "madihaakram@gmail.com",
      phone: "+92 333 5555555",
      status: "suspended",
      kycStatus: "pending",
      balance: "Rs 4,375",
      joined: "2024-01-13",
      lastActive: "3 days ago",
      transactions: 23,
      riskLevel: "high",
      country: "Pakistan",
      city: "Islamabad",
      walletAddress: "0x456d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "basic",
      referrals: 0,
    },
    {
      id: "USR004",
      name: "Muhammad Rahhab",
      email: "mrahhab@gmail.com",
      phone: "+92 345 1111111",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 7,250",
      joined: "2024-01-12",
      lastActive: "5 hours ago",
      transactions: 67,
      riskLevel: "low",
      country: "Pakistan",
      city: "Faisalabad",
      walletAddress: "0x789d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "standard",
      referrals: 3,
    },
    {
      id: "USR005",
      name: "Talha iOS",
      email: "talhaios@gmail.com",
      phone: "+92 301 2222222",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 3,890",
      joined: "2024-01-11",
      lastActive: "1 hour ago",
      transactions: 112,
      riskLevel: "low",
      country: "Pakistan",
      city: "Multan",
      walletAddress: "0xABCd35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "premium",
      referrals: 7,
    },
    {
      id: "USR006",
      name: "Bilal Khaw",
      email: "bilalkhaw@gmail.com",
      phone: "+92 322 3333333",
      status: "pending",
      kycStatus: "pending",
      balance: "Rs 1,560",
      joined: "2024-01-10",
      lastActive: "2 days ago",
      transactions: 34,
      riskLevel: "medium",
      country: "Pakistan",
      city: "Rawalpindi",
      walletAddress: "0xDEFd35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "basic",
      referrals: 1,
    },
    {
      id: "USR007",
      name: "Ali UK",
      email: "aliuk@gmail.com",
      phone: "+92 334 4444444",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 9,120",
      joined: "2024-01-09",
      lastActive: "30 minutes ago",
      transactions: 203,
      riskLevel: "low",
      country: "Pakistan",
      city: "Peshawar",
      walletAddress: "0x123d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "premium",
      referrals: 12,
    },
    {
      id: "USR008",
      name: "Waqas Malik",
      email: "waqasmalik@gmail.com",
      phone: "+92 315 5555555",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 2,340",
      joined: "2024-01-08",
      lastActive: "4 hours ago",
      transactions: 78,
      riskLevel: "low",
      country: "Pakistan",
      city: "Sialkot",
      walletAddress: "0x456d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "standard",
      referrals: 4,
    },
    {
      id: "USR009",
      name: "iOS Pop",
      email: "iospop@gmail.com",
      phone: "+92 336 6666666",
      status: "suspended",
      kycStatus: "rejected",
      balance: "Rs 890",
      joined: "2024-01-07",
      lastActive: "1 week ago",
      transactions: 12,
      riskLevel: "high",
      country: "Pakistan",
      city: "Gujranwala",
      walletAddress: "0x789d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "basic",
      referrals: 0,
    },
    {
      id: "USR010",
      name: "Khawaja Bilal",
      email: "khawajabilal@gmail.com",
      phone: "+92 347 7777777",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 5,670",
      joined: "2024-01-06",
      lastActive: "3 hours ago",
      transactions: 156,
      riskLevel: "low",
      country: "Pakistan",
      city: "Sargodha",
      walletAddress: "0xABCd35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "standard",
      referrals: 6,
    },
    {
      id: "USR011",
      name: "Danial Sajid",
      email: "danialsajid@gmail.com",
      phone: "+92 318 8888888",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 4,230",
      joined: "2024-01-05",
      lastActive: "6 hours ago",
      transactions: 94,
      riskLevel: "low",
      country: "Pakistan",
      city: "Bahawalpur",
      walletAddress: "0xDEFd35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "standard",
      referrals: 3,
    },
    {
      id: "USR012",
      name: "Waleed Raj",
      email: "waleedraj@gmail.com",
      phone: "+92 329 9999999",
      status: "pending",
      kycStatus: "pending",
      balance: "Rs 1,780",
      joined: "2024-01-04",
      lastActive: "1 day ago",
      transactions: 45,
      riskLevel: "medium",
      country: "Pakistan",
      city: "Hyderabad",
      walletAddress: "0x123d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "basic",
      referrals: 2,
    },
    {
      id: "USR013",
      name: "Usman Chaudhry",
      email: "usmanchaudhry@gmail.com",
      phone: "+92 340 1010101",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 6,450",
      joined: "2024-01-03",
      lastActive: "2 hours ago",
      transactions: 187,
      riskLevel: "low",
      country: "Pakistan",
      city: "Quetta",
      walletAddress: "0x456d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "premium",
      referrals: 8,
    },
    {
      id: "USR014",
      name: "Khawar Hamza",
      email: "khawarhamza@gmail.com",
      phone: "+92 351 1212121",
      status: "active",
      kycStatus: "verified",
      balance: "Rs 3,120",
      joined: "2024-01-02",
      lastActive: "1 hour ago",
      transactions: 76,
      riskLevel: "low",
      country: "Pakistan",
      city: "Sahiwal",
      walletAddress: "0x789d35Cc6634C0532925a3b8D4C2C4e4C4C4C4C4",
      tier: "standard",
      referrals: 4,
    },
  ]

  const userStats = [
    { title: "Total Users", value: "247", change: "+12", icon: Users },
    { title: "Active Users", value: "189", change: "+8", icon: UserCheck },
    { title: "KYC Pending", value: "34", change: "-5", icon: AlertTriangle },
    { title: "High Risk", value: "15", change: "+2", icon: Shield },
  ]

  const recentActions = [
    {
      user: "Hamza Ahmed",
      action: "Account Verified",
      timestamp: "2 minutes ago",
      type: "success",
    },
    {
      user: "Afaq Ahmad",
      action: "Account Suspended",
      timestamp: "15 minutes ago",
      type: "warning",
    },
    {
      user: "Muhammad Rahhab",
      action: "KYC Rejected",
      timestamp: "1 hour ago",
      type: "error",
    },
    {
      user: "Daniyal",
      action: "Password Reset",
      timestamp: "2 hours ago",
      
      type: "info",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "suspended":
        return <Badge variant="destructive">Suspended</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "banned":
        return <Badge variant="destructive">Banned</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getKycBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-100 text-green-800">Verified</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>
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

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case "premium":
        return <Badge className="bg-purple-100 text-purple-800">Premium</Badge>
      case "standard":
        return <Badge className="bg-blue-100 text-blue-800">Standard</Badge>
      case "basic":
        return <Badge variant="outline">Basic</Badge>
      default:
        return <Badge variant="outline">{tier}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-1">Comprehensive user administration and monitoring</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Users
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {userStats.map((stat, index) => (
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main User List */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                User Directory
              </CardTitle>
              <CardDescription>Manage and monitor all platform users</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Filters */}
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
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterRisk} onValueChange={setFilterRisk}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Risk" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Risk</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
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
                            {getKycBadge(user.kycStatus)}
                            {getRiskBadge(user.riskLevel)}
                            {getTierBadge(user.tier)}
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
                            {user.city}, {user.country} • {user.transactions} transactions • {user.referrals} referrals
                          </div>
                        </div>
                      </div>

                      <div className="text-md font-bold">{user.balance}</div>
                      
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Actions Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Actions</CardTitle>
              <CardDescription>Latest user management activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActions.map((action, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 border-l-4 border-l-blue-500 bg-gray-50 rounded"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium">{action.user}</p>
                        <Badge
                          variant={
                            action.type === "success"
                              ? "default"
                              : action.type === "warning"
                                ? "secondary"
                                : action.type === "error"
                                  ? "destructive"
                                  : "outline"
                          }
                        >
                          {action.action}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{action.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  )
}
