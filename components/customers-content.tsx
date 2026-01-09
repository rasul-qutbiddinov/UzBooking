"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Search,
  Phone,
  Mail,
  Calendar,
  Star,
  MoreHorizontal,
  MessageSquare,
  User,
  TrendingUp,
  Clock,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Customer {
  id: string
  name: string
  phone: string
  email?: string
  avatar: string
  totalBookings: number
  totalSpent: number
  lastBooking: string
  rating: number
  status: "active" | "inactive" | "vip"
  joinDate: string
  favoriteService: string
  notes?: string
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "Akmal Karimov",
    phone: "+998901234567",
    email: "akmal@example.com",
    avatar: "AK",
    totalBookings: 15,
    totalSpent: 2250000,
    lastBooking: "2024-01-25",
    rating: 4.8,
    status: "vip",
    joinDate: "2023-08-15",
    favoriteService: "Hair Cut & Styling",
    notes: "Prefers morning appointments",
  },
  {
    id: "2",
    name: "Dilnoza Usmanova",
    phone: "+998907654321",
    email: "dilnoza@example.com",
    avatar: "DU",
    totalBookings: 8,
    totalSpent: 1600000,
    lastBooking: "2024-01-25",
    rating: 4.9,
    status: "active",
    joinDate: "2023-11-20",
    favoriteService: "Restaurant Dining",
  },
  {
    id: "3",
    name: "Bobur Toshev",
    phone: "+998909876543",
    avatar: "BT",
    totalBookings: 12,
    totalSpent: 960000,
    lastBooking: "2024-01-25",
    rating: 4.6,
    status: "active",
    joinDate: "2023-09-10",
    favoriteService: "Car Wash",
  },
  {
    id: "4",
    name: "Malika Nazarova",
    phone: "+998905432109",
    email: "malika@example.com",
    avatar: "MN",
    totalBookings: 25,
    totalSpent: 1250000,
    lastBooking: "2024-01-25",
    rating: 4.7,
    status: "vip",
    joinDate: "2023-06-05",
    favoriteService: "Yoga Classes",
  },
  {
    id: "5",
    name: "Sardor Abdullayev",
    phone: "+998901111111",
    avatar: "SA",
    totalBookings: 6,
    totalSpent: 600000,
    lastBooking: "2024-01-20",
    rating: 4.5,
    status: "active",
    joinDate: "2023-12-01",
    favoriteService: "English Lessons",
  },
  {
    id: "6",
    name: "Nigora Rashidova",
    phone: "+998902222222",
    email: "nigora@example.com",
    avatar: "NR",
    totalBookings: 3,
    totalSpent: 1500000,
    lastBooking: "2024-01-15",
    rating: 4.3,
    status: "inactive",
    joinDate: "2024-01-01",
    favoriteService: "Hotel Stay",
  },
]

export function CustomersContent() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("name")
  const { toast } = useToast()

  const filteredCustomers = customers
    .filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone.includes(searchTerm) ||
        customer.email?.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || customer.status === statusFilter
      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "bookings":
          return b.totalBookings - a.totalBookings
        case "spent":
          return b.totalSpent - a.totalSpent
        case "rating":
          return b.rating - a.rating
        default:
          return 0
      }
    })

  const updateCustomerStatus = (id: string, newStatus: "active" | "inactive" | "vip") => {
    setCustomers(customers.map((customer) => (customer.id === id ? { ...customer, status: newStatus } : customer)))
    toast({
      title: "Customer Updated",
      description: `Customer status changed to ${newStatus}.`,
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "vip":
        return "bg-purple-100 text-purple-800"
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatCurrency = (amount: number) => {
    return (amount / 1000000).toFixed(1) + "M UZS"
  }

  const getCustomerStats = () => {
    return {
      total: customers.length,
      active: customers.filter((c) => c.status === "active").length,
      vip: customers.filter((c) => c.status === "vip").length,
      inactive: customers.filter((c) => c.status === "inactive").length,
    }
  }

  const stats = getCustomerStats()

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
        <p className="text-muted-foreground">Manage your customer relationships and track their activity</p>
      </div>

      {/* Customer Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">VIP Customers</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{stats.vip}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inactive</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-600">{stats.inactive}</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different views */}
      <Tabs defaultValue="list" className="space-y-4">
        <TabsList>
          <TabsTrigger value="list">Customer List</TabsTrigger>
          <TabsTrigger value="business">Business Insights</TabsTrigger>
          <TabsTrigger value="chat">Chat History</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Filter Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, phone, or email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="vip">VIP</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="name">Name</SelectItem>
                      <SelectItem value="bookings">Bookings</SelectItem>
                      <SelectItem value="spent">Amount Spent</SelectItem>
                      <SelectItem value="rating">Rating</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer List */}
          <div className="space-y-4">
            {filteredCustomers.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">No customers found</h3>
                    <p className="text-muted-foreground">
                      {searchTerm || statusFilter !== "all" ? "Try adjusting your filters" : "No customers available"}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              filteredCustomers.map((customer) => (
                <Card key={customer.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-lg font-medium">
                          {customer.avatar}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{customer.name}</h3>
                            <Badge className={getStatusColor(customer.status)}>{customer.status}</Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Phone className="h-4 w-4" />
                              {customer.phone}
                            </div>
                            {customer.email && (
                              <div className="flex items-center gap-1">
                                <Mail className="h-4 w-4" />
                                {customer.email}
                              </div>
                            )}
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              {customer.rating}
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{customer.totalBookings} bookings</span>
                            <span>{formatCurrency(customer.totalSpent)} spent</span>
                            <span>Joined {new Date(customer.joinDate).toLocaleDateString()}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">Favorite: {customer.favoriteService}</p>
                          {customer.notes && (
                            <p className="text-sm text-muted-foreground italic">Note: {customer.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Contact
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => updateCustomerStatus(customer.id, "vip")}>
                              <Star className="mr-2 h-4 w-4 text-purple-600" />
                              Make VIP
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateCustomerStatus(customer.id, "active")}>
                              <TrendingUp className="mr-2 h-4 w-4 text-green-600" />
                              Mark Active
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateCustomerStatus(customer.id, "inactive")}>
                              <Clock className="mr-2 h-4 w-4 text-gray-600" />
                              Mark Inactive
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Calendar className="mr-2 h-4 w-4" />
                              View Booking History
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="business" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Customer Lifetime Value</CardTitle>
                <CardDescription>Average value per customer segment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">VIP Customers</span>
                  <span className="text-sm font-bold text-purple-600">2.8M UZS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Active Customers</span>
                  <span className="text-sm font-bold text-green-600">1.2M UZS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">New Customers</span>
                  <span className="text-sm font-bold text-blue-600">450K UZS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Average</span>
                  <span className="text-sm font-bold">1.1M UZS</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Acquisition</CardTitle>
                <CardDescription>How customers find your business</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { source: "Word of Mouth", count: 89, percentage: 47.1, color: "bg-blue-500" },
                  { source: "Social Media", count: 56, percentage: 29.6, color: "bg-green-500" },
                  { source: "Online Search", count: 28, percentage: 14.8, color: "bg-purple-500" },
                  { source: "Direct Visit", count: 16, percentage: 8.5, color: "bg-orange-500" },
                ].map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{item.source}</span>
                      <span className="text-muted-foreground">
                        {item.count} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Behavior Analysis</CardTitle>
              <CardDescription>Understanding your customer patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <h4 className="font-medium">Booking Frequency</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Weekly</span>
                      <span>23%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Monthly</span>
                      <span>45%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Quarterly</span>
                      <span>32%</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Preferred Time</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Morning</span>
                      <span>34%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Afternoon</span>
                      <span>41%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Evening</span>
                      <span>25%</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Service Preference</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Single Service</span>
                      <span>67%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Multiple Services</span>
                      <span>33%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chat" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Communication Overview</CardTitle>
                <CardDescription>Customer interaction statistics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Messages</span>
                  <span className="text-sm font-bold">3,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Active Conversations</span>
                  <span className="text-sm font-bold text-green-600">23</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Avg Response Time</span>
                  <span className="text-sm font-bold text-blue-600">1.8 min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Customer Satisfaction</span>
                  <span className="text-sm font-bold text-purple-600">96.2%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Most Active Customers</CardTitle>
                <CardDescription>Customers with most interactions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {customers.slice(0, 4).map((customer, index) => (
                  <div key={customer.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                        {customer.avatar}
                      </div>
                      <span className="text-sm font-medium">{customer.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {Math.floor(Math.random() * 50 + 10)} messages
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Conversations</CardTitle>
              <CardDescription>Latest customer messages and inquiries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    customer: customers[0],
                    message: "Hi, I'd like to book a table for tonight. Do you have availability?",
                    time: "5 minutes ago",
                    status: "unread",
                  },
                  {
                    customer: customers[1],
                    message: "Thank you for the great service! Will definitely come back.",
                    time: "1 hour ago",
                    status: "read",
                  },
                  {
                    customer: customers[2],
                    message: "Can I reschedule my appointment to next week?",
                    time: "2 hours ago",
                    status: "replied",
                  },
                  {
                    customer: customers[3],
                    message: "What are your rates for group fitness classes?",
                    time: "3 hours ago",
                    status: "replied",
                  },
                ].map((conversation, index) => (
                  <div key={index} className="flex items-start space-x-4 p-3 border rounded-lg">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium">
                      {conversation.customer.avatar}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{conversation.customer.name}</p>
                        <Badge
                          variant={
                            conversation.status === "unread"
                              ? "destructive"
                              : conversation.status === "replied"
                                ? "default"
                                : "secondary"
                          }
                          className="text-xs"
                        >
                          {conversation.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{conversation.message}</p>
                      <p className="text-xs text-muted-foreground">{conversation.time}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="h-4 w-4" />
                    </Button>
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
