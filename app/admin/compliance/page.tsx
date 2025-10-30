"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Download,
  Search,
  Shield,
  Users,
  Clock,
  Flag,
} from "lucide-react"

export default function AdminCompliancePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")


  const handleDownload = () => {
    const kycData = [
      {
        name: "Hamza Ahmed",
        status: "Pending",
        risk: "Low",
        email: "hamzakhaw12@gmail.com",
        country: "Pakistan",
        submitted: "2024-01-15 14:30:00",
        documents: "ID Card, Address Proof, Bank Statement",
        reason: "",
      },
      {
        name: "Hamza Ahmad",
        status: "Approved",
        risk: "Low",
        email: "afaq.ahmed@email.com",
        country: "Pakistan",
        submitted: "2024-01-14 10:20:00",
        documents: "Passport, Utility Bill, Bank Statement",
        reason: "",
      },
      {
        name: "Madiha Akram",
        status: "Flagged",
        risk: "High",
        email: "madiha.akram@email.com",
        country: "Pakistan",
        submitted: "2024-01-13 16:45:00",
        documents: "",
        reason: "Incomplete documentation",
      },
    ];

    const header = Object.keys(kycData[0]).join(",") + "\n";
    const rows = kycData.map(row =>
      Object.values(row).map(value => `"${value}"`).join(",")
    ).join("\n");

    const csvContent = header + rows;
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "kyc-data.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const kycApplications = [
    {
      id: "kyc_001",
      user: "Hamza Ahmed",
      email: "hamzakhaw12@gmail.com",
      status: "pending",
      submitted: "2024-01-15 14:30:00",
      documents: ["ID Card", "Address Proof", "Bank Statement"],
      riskLevel: "Low",
      country: "Pakistan",
    },
    {
      id: "kyc_002",
      user: "Hamza Ahmad",
      email: "afaq.ahmed@email.com",
      status: "approved",
      submitted: "2024-01-14 10:20:00",
      documents: ["Passport", "Utility Bill", "Bank Statement"],
      riskLevel: "Low",
      country: "Pakistan",
    },
    {
      id: "kyc_003",
      user: "Madiha Akram",
      email: "madiha.akram@email.com",
      status: "rejected",
      submitted: "2024-01-13 16:45:00",
      documents: ["ID Card", "Address Proof"],
      riskLevel: "High",
      country: "Pakistan",
      rejectionReason: "Incomplete documentation",
    },
  ]

  const amlAlerts = [
    {
      id: "aml_001",
      user: "John Doe",
      type: "Large Transaction",
      amount: "Rs850,000",
      description: "Multiple large deposits within 24 hours",
      timestamp: "2024-01-15 16:30:00",
      status: "investigating",
      riskScore: 85,
    },
    {
      id: "aml_002",
      user: "Jane Smith",
      type: "Suspicious Pattern",
      amount: "Rs125,000",
      description: "Rapid deposit and withdrawal pattern",
      timestamp: "2024-01-15 14:20:00",
      status: "resolved",
      riskScore: 65,
    },
    {
      id: "aml_003",
      user: "Bob Wilson",
      type: "High Risk Country",
      amount: "Rs45,000",
      description: "Transaction from high-risk jurisdiction",
      timestamp: "2024-01-15 12:15:00",
      status: "flagged",
      riskScore: 75,
    },
  ]

  const complianceReports = [
    {
      id: "report_001",
      title: "Monthly AML Report",
      type: "AML",
      period: "December 2023",
      generated: "2024-01-01 09:00:00",
      status: "completed",
      size: "2.4 MB",
    },
    {
      id: "report_002",
      title: "KYC Compliance Summary",
      type: "KYC",
      period: "Q4 2023",
      generated: "2024-01-01 10:30:00",
      status: "completed",
      size: "1.8 MB",
    },
    {
      id: "report_003",
      title: "Regulatory Filing",
      type: "Regulatory",
      period: "December 2023",
      generated: "2024-01-15 14:00:00",
      status: "pending",
      size: "3.2 MB",
    },
  ]

  const sanctionsScreening = [
    {
      id: "screen_001",
      user: "Ahmed Hassan",
      email: "ahmed.hassan@email.com",
      result: "clear",
      screened: "2024-01-15 16:45:00",
      lists: ["OFAC", "UN", "EU"],
      riskLevel: "Low",
    },
    {
      id: "screen_002",
      user: "Maria Rodriguez",
      email: "maria.rodriguez@email.com",
      result: "match",
      screened: "2024-01-15 15:30:00",
      lists: ["OFAC", "UN", "EU"],
      riskLevel: "High",
      matchDetails: "Potential match on OFAC list",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
      case "completed":
      case "clear":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Approved
          </Badge>
        )
      case "pending":
      case "investigating":
        return <Badge variant="secondary">Pending</Badge>
      case "rejected":
      case "flagged":
      case "match":
        return <Badge variant="destructive">Flagged</Badge>
      case "resolved":
        return <Badge variant="default">Resolved</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getRiskBadge = (risk: string | number) => {
    if (typeof risk === "number") {
      if (risk >= 80) return <Badge variant="destructive">High ({risk})</Badge>
      if (risk >= 60)
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Medium ({risk})
          </Badge>
        )
      return (
        <Badge variant="default" className="bg-green-100 text-green-800">
          Low ({risk})
        </Badge>
      )
    }

    switch (risk) {
      case "Low":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Low
          </Badge>
        )
      case "Medium":
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Medium
          </Badge>
        )
      case "High":
        return <Badge variant="destructive">High</Badge>
      default:
        return <Badge variant="outline">{risk}</Badge>
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Compliance Management</h1>
        <p className="text-gray-600 mt-2">KYC, AML, and regulatory compliance oversight</p>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending KYC</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kycApplications.filter((k) => k.status === "pending").length}</div>
            <p className="text-xs text-muted-foreground">Require review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AML Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{amlAlerts.filter((a) => a.status !== "resolved").length}</div>
            <p className="text-xs text-muted-foreground">Active alerts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
            <Shield className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96%</div>
            <p className="text-xs text-muted-foreground">Overall compliance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reports Due</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{complianceReports.filter((r) => r.status === "pending").length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="kyc" className="space-y-6">
        <TabsList>
          <TabsTrigger value="kyc">KYC Applications</TabsTrigger>
          <TabsTrigger value="aml">AML Monitoring</TabsTrigger>
          <TabsTrigger value="sanctions">Sanctions Screening</TabsTrigger>
          <TabsTrigger value="reports">Compliance Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="kyc" className="space-y-6">
          {/* KYC Filters */}
          <Card>
            <CardHeader>
              <CardTitle>KYC Application Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search applications..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Actions</label>
                  <Button className="w-full" onClick={handleDownload}>
                    <Download className="mr-2 h-4 w-4" />
                    Export KYC Data
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* KYC Applications List */}
          <Card>
            <CardHeader>
              <CardTitle>KYC Applications</CardTitle>
              <CardDescription>Review and manage user identity verification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {kycApplications.map((application) => (
                  <div key={application.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <p className="font-medium">{application.user}</p>
                            {getStatusBadge(application.status)}
                            {getRiskBadge(application.riskLevel)}
                          </div>
                          <p className="text-sm text-gray-600">{application.email}</p>
                          <p className="text-sm text-gray-500">Country: {application.country}</p>
                          <p className="text-xs text-gray-400">Submitted: {application.submitted}</p>
                          {application.rejectionReason && (
                            <p className="text-xs text-red-600 mt-1">Reason: {application.rejectionReason}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="mb-2">
                          <p className="text-sm font-medium">Documents:</p>
                          {application.documents.map((doc, index) => (
                            <Badge key={index} variant="outline" className="mr-1 mb-1 text-xs">
                              {doc}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            Review
                          </Button>
                          {application.status === "pending" && (
                            <>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Approve
                              </Button>
                              <Button size="sm" variant="destructive">
                                <XCircle className="h-3 w-3 mr-1" />
                                Reject
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="aml" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AML Monitoring</CardTitle>
              <CardDescription>Anti-Money Laundering alerts and investigations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {amlAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            alert.riskScore >= 80
                              ? "bg-red-100"
                              : alert.riskScore >= 60
                                ? "bg-yellow-100"
                                : "bg-blue-100"
                          }`}
                        >
                          <AlertTriangle
                            className={`h-5 w-5 ${
                              alert.riskScore >= 80
                                ? "text-red-600"
                                : alert.riskScore >= 60
                                  ? "text-yellow-600"
                                  : "text-blue-600"
                            }`}
                          />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <p className="font-medium">{alert.user}</p>
                            {getStatusBadge(alert.status)}
                            {getRiskBadge(alert.riskScore)}
                          </div>
                          <p className="text-sm text-gray-600">{alert.type}</p>
                          <p className="text-sm text-gray-500">{alert.description}</p>
                          <p className="text-xs text-gray-400">{alert.timestamp}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-lg">{alert.amount}</p>
                        <div className="flex space-x-2 mt-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            Investigate
                          </Button>
                          {alert.status !== "resolved" && (
                            <Button size="sm">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Resolve
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sanctions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Sanctions Screening</CardTitle>
              <CardDescription>Automated screening against sanctions lists</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sanctionsScreening.map((screening) => (
                  <div key={screening.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            screening.result === "match" ? "bg-red-100" : "bg-green-100"
                          }`}
                        >
                          <Flag
                            className={`h-5 w-5 ${screening.result === "match" ? "text-red-600" : "text-green-600"}`}
                          />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <p className="font-medium">{screening.user}</p>
                            {getStatusBadge(screening.result)}
                            {getRiskBadge(screening.riskLevel)}
                          </div>
                          <p className="text-sm text-gray-600">{screening.email}</p>
                          <p className="text-sm text-gray-500">Lists: {screening.lists.join(", ")}</p>
                          <p className="text-xs text-gray-400">Screened: {screening.screened}</p>
                          {screening.matchDetails && (
                            <p className="text-xs text-red-600 mt-1">{screening.matchDetails}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          Details
                        </Button>
                        {screening.result === "match" && (
                          <Button size="sm" variant="destructive">
                            <Flag className="h-3 w-3 mr-1" />
                            Escalate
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

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Reports</CardTitle>
              <CardDescription>Generate and manage regulatory reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{report.title}</p>
                        <p className="text-sm text-gray-600">
                          {report.type} - {report.period}
                        </p>
                        <p className="text-xs text-gray-500">Generated: {report.generated}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-2">
                        {getStatusBadge(report.status)}
                        <span className="text-sm text-gray-500">{report.size}</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t">
                <Button>
                  <FileText className="h-4 w-4 mr-2" />
                  Generate New Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
