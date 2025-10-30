"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import { UserCheck, Search, Filter, Download, Eye, CheckCircle, XCircle, Clock, FileText, Users } from "lucide-react"

export default function KYCVerificationPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedApplication, setSelectedApplication] = useState<any>(null)

  const kycApplications = [
    {
      id: "KYC001",
      user: "Hamza Ahmed",
      email: "hamzakhaw12@gmail.com",
      phone: "+92 300 1234567",
      status: "pending",
      submitted: "2024-01-15 14:30:00",
      documents: {
        idCard: { status: "uploaded", url: "/docs/id-001.jpg", verified: false },
        addressProof: { status: "uploaded", url: "/docs/address-001.jpg", verified: false },
        bankStatement: { status: "uploaded", url: "/docs/bank-001.pdf", verified: false },
        selfie: { status: "uploaded", url: "/docs/selfie-001.jpg", verified: false },
      },
      personalInfo: {
        fullName: "Hamza Ahmed Khan",
        dateOfBirth: "1995-03-15",
        nationality: "Pakistani",
        address: "House 123, Block A, Gulshan-e-Iqbal, Karachi",
        occupation: "Software Engineer",
        income: "Rs 150,000/month",
      },
      riskLevel: "low",
      notes: "",
    },
    {
      id: "KYC002",
      user: "Hamza Ahmad",
      email: "afaq.ahmed@email.com",
      phone: "+92 321 9876543",
      status: "approved",
      submitted: "2024-01-14 10:20:00",
      approved: "2024-01-14 16:45:00",
      documents: {
        idCard: { status: "verified", url: "/docs/id-002.jpg", verified: true },
        addressProof: { status: "verified", url: "/docs/address-002.jpg", verified: true },
        bankStatement: { status: "verified", url: "/docs/bank-002.pdf", verified: true },
        selfie: { status: "verified", url: "/docs/selfie-002.jpg", verified: true },
      },
      personalInfo: {
        fullName: "Hamza Ahmad",
        dateOfBirth: "1992-07-22",
        nationality: "Pakistani",
        address: "Flat 45, DHA Phase 5, Lahore",
        occupation: "Business Owner",
        income: "Rs 300,000/month",
      },
      riskLevel: "low",
      notes: "All documents verified successfully",
    },
    {
      id: "KYC003",
      user: "Madiha Akram",
      email: "madiha.akram@email.com",
      phone: "+92 333 5555555",
      status: "rejected",
      submitted: "2024-01-13 16:45:00",
      rejected: "2024-01-14 09:30:00",
      documents: {
        idCard: { status: "rejected", url: "/docs/id-003.jpg", verified: false },
        addressProof: { status: "missing", url: "", verified: false },
        bankStatement: { status: "uploaded", url: "/docs/bank-003.pdf", verified: false },
        selfie: { status: "rejected", url: "/docs/selfie-003.jpg", verified: false },
      },
      personalInfo: {
        fullName: "Madiha Akram",
        dateOfBirth: "1998-11-08",
        nationality: "Pakistani",
        address: "House 67, F-8, Islamabad",
        occupation: "Student",
        income: "Rs 25,000/month",
      },
      riskLevel: "medium",
      notes: "ID card image unclear, address proof missing",
      rejectionReason: "Incomplete documentation and unclear ID card image",
    },
  ]

  const kycStats = [
    { title: "Pending Review", value: "23", change: "+5", icon: Clock },
    { title: "Approved Today", value: "12", change: "+3", icon: CheckCircle },
    { title: "Rejected", value: "8", change: "+2", icon: XCircle },
    { title: "Total Applications", value: "156", change: "+15", icon: Users },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "pending":
        return <Badge variant="secondary">Pending Review</Badge>
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>
      case "incomplete":
        return <Badge className="bg-yellow-100 text-yellow-800">Incomplete</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getDocumentStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-100 text-green-800">Verified</Badge>
      case "uploaded":
        return <Badge variant="secondary">Pending</Badge>
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>
      case "missing":
        return <Badge className="bg-red-100 text-red-800">Missing</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleApprove = (id: string) => {
    console.log("Approving KYC:", id)
    // Implementation for approval
  }

  const handleReject = (id: string, reason: string) => {
    console.log("Rejecting KYC:", id, "Reason:", reason)
    // Implementation for rejection
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">KYC Verification</h1>
          <p className="text-gray-600 mt-1">Review and manage user identity verification applications</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <FileText className="h-4 w-4 mr-2" />
            Bulk Review
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {kycStats.map((stat, index) => (
          <Card key={index} className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{stat.change}</span> from yesterday
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList>
          <TabsTrigger value="pending">Pending Review</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
          <TabsTrigger value="all">All Applications</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCheck className="h-5 w-5 mr-2" />
                Pending KYC Applications
              </CardTitle>
              <CardDescription>Applications requiring immediate review</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by name, email, or ID..."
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
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>

              {/* Applications List */}
              <div className="space-y-4">
                {kycApplications
                  .filter((app) => app.status === "pending")
                  .map((application) => (
                    <div key={application.id} className="p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback className="bg-blue-100 text-blue-600">
                              {application.user
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-medium text-lg">{application.user}</h3>
                              <span className="text-sm text-gray-500">#{application.id}</span>
                              {getStatusBadge(application.status)}
                            </div>
                            <div className="text-sm text-gray-600">
                              <p>{application.email}</p>
                              <p>{application.phone}</p>
                            </div>
                            <div className="text-sm text-gray-500">
                              <p>Submitted: {application.submitted}</p>
                              <p>Risk Level: {application.riskLevel}</p>
                            </div>
                            <div className="flex space-x-2 mt-2">
                              {Object.entries(application.documents).map(([docType, doc]) => (
                                <div key={docType} className="text-xs">
                                  {getDocumentStatusBadge(doc.status)}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline" onClick={() => setSelectedApplication(application)}>
                                <Eye className="h-3 w-3 mr-1" />
                                Review
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>KYC Application Review - {application.user}</DialogTitle>
                                <DialogDescription>Review all documents and personal information</DialogDescription>
                              </DialogHeader>
                              {selectedApplication && (
                                <div className="space-y-6">
                                  {/* Personal Information */}
                                  <div>
                                    <h4 className="font-medium mb-3">Personal Information</h4>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                      <div>
                                        <span className="text-gray-600">Full Name:</span>
                                        <p className="font-medium">{selectedApplication.personalInfo.fullName}</p>
                                      </div>
                                      <div>
                                        <span className="text-gray-600">Date of Birth:</span>
                                        <p className="font-medium">{selectedApplication.personalInfo.dateOfBirth}</p>
                                      </div>
                                      <div>
                                        <span className="text-gray-600">Nationality:</span>
                                        <p className="font-medium">{selectedApplication.personalInfo.nationality}</p>
                                      </div>
                                      <div>
                                        <span className="text-gray-600">Occupation:</span>
                                        <p className="font-medium">{selectedApplication.personalInfo.occupation}</p>
                                      </div>
                                      <div className="col-span-2">
                                        <span className="text-gray-600">Address:</span>
                                        <p className="font-medium">{selectedApplication.personalInfo.address}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Documents */}
                                  <div>
                                    <h4 className="font-medium mb-3">Documents</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                      {Object.entries(selectedApplication.documents).map(([docType, doc]) => (
                                        <div key={docType} className="p-3 border rounded">
                                          <div className="flex justify-between items-center mb-2">
                                            <span className="font-medium capitalize">
                                              {docType.replace(/([A-Z])/g, " $1")}
                                            </span>
                                            {getDocumentStatusBadge(doc.status)}
                                          </div>
                                          {doc.url && (
                                            <div className="text-sm text-blue-600 hover:underline cursor-pointer">
                                              View Document
                                            </div>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Actions */}
                                  <div className="flex justify-end space-x-3 pt-4 border-t">
                                    <Button
                                      variant="outline"
                                      onClick={() => handleReject(selectedApplication.id, "Needs review")}
                                    >
                                      <XCircle className="h-4 w-4 mr-2" />
                                      Request More Info
                                    </Button>
                                    <Button
                                      variant="destructive"
                                      onClick={() => handleReject(selectedApplication.id, "Invalid documents")}
                                    >
                                      <XCircle className="h-4 w-4 mr-2" />
                                      Reject
                                    </Button>
                                    <Button
                                      className="bg-green-600 hover:bg-green-700"
                                      onClick={() => handleApprove(selectedApplication.id)}
                                    >
                                      <CheckCircle className="h-4 w-4 mr-2" />
                                      Approve
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleApprove(application.id)}
                          >
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Quick Approve
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approved" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Approved Applications</CardTitle>
              <CardDescription>Successfully verified KYC applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {kycApplications
                  .filter((app) => app.status === "approved")
                  .map((application) => (
                    <div key={application.id} className="p-4 border-l-4 border-l-green-500 bg-green-50 rounded">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{application.user}</h4>
                          <p className="text-sm text-gray-600">{application.email}</p>
                          <p className="text-xs text-gray-500">
                            Approved: {application.approved} | Submitted: {application.submitted}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getStatusBadge(application.status)}
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rejected" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rejected Applications</CardTitle>
              <CardDescription>KYC applications that were rejected</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {kycApplications
                  .filter((app) => app.status === "rejected")
                  .map((application) => (
                    <div key={application.id} className="p-4 border-l-4 border-l-red-500 bg-red-50 rounded">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{application.user}</h4>
                          <p className="text-sm text-gray-600">{application.email}</p>
                          <p className="text-sm text-red-600">Reason: {application.rejectionReason}</p>
                          <p className="text-xs text-gray-500">
                            Rejected: {application.rejected} | Submitted: {application.submitted}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getStatusBadge(application.status)}
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            Review
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="all" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>All KYC Applications</CardTitle>
              <CardDescription>Complete list of all KYC applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {kycApplications.map((application) => (
                  <div key={application.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {application.user
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{application.user}</h4>
                          <p className="text-sm text-gray-600">{application.email}</p>
                          <p className="text-xs text-gray-500">Submitted: {application.submitted}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(application.status)}
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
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
