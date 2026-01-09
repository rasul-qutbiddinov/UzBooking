"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Eye,
  CheckCircle,
  Plus,
  Clock,
  TrendingUp,
  BarChart3,
  Users,
  MessageSquare,
  Star,
  Search,
  Phone,
} from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { useTelegram } from "@/components/telegram-provider"

const recentBookings = [
  {
    id: 1,
    customerName: "Akmal Karimov",
    service: "Hair Cut",
    time: "10:00 AM",
    status: "confirmed",
    avatar: "AK",
  },
  {
    id: 2,
    customerName: "Dilnoza Usmanova",
    service: "Table for 4",
    time: "12:30 PM",
    status: "pending",
    avatar: "DU",
  },
  {
    id: 3,
    customerName: "Bobur Toshev",
    service: "Car Wash",
    time: "2:00 PM",
    status: "confirmed",
    avatar: "BT",
  },
  {
    id: 4,
    customerName: "Malika Nazarova",
    service: "Yoga Class",
    time: "6:00 PM",
    status: "confirmed",
    avatar: "MN",
  },
]

const mockCustomers = [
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
]

const mockAnalytics = {
  overview: {
    totalRevenue: 15750000,
    revenueGrowth: 12.5,
    totalBookings: 234,
    bookingsGrowth: 8.3,
    totalCustomers: 189,
    customersGrowth: 15.2,
    averageRating: 4.7,
    ratingChange: 0.2,
  },
  servicePerformance: [
    { name: "PowerFit Gym", bookings: 78, revenue: 3900000, rating: 4.8, growth: 15.2 },
    { name: "AutoCare Service", bookings: 56, revenue: 2800000, rating: 4.6, growth: 8.7 },
    { name: "Bella Vista Restaurant", bookings: 45, revenue: 2250000, rating: 4.9, growth: 12.1 },
  ],
  timeSlots: [
    { time: "09:00-12:00", bookings: 45, percentage: 19.2 },
    { time: "12:00-15:00", bookings: 67, percentage: 28.6 },
    { time: "15:00-18:00", bookings: 89, percentage: 38.0 },
    { time: "18:00-21:00", bookings: 33, percentage: 14.1 },
  ],
}

const mockChats = [
  {
    id: "1",
    customer: mockCustomers[0],
    unread: 2,
    lastMessage: "Can I reschedule my appointment for tomorrow?",
    time: "2 minutes ago",
    status: "online",
  },
  {
    id: "2",
    customer: mockCustomers[1],
    unread: 0,
    lastMessage: "Thank you for the confirmation!",
    time: "15 minutes ago",
    status: "offline",
  },
  {
    id: "3",
    customer: mockCustomers[2],
    unread: 1,
    lastMessage: "Do you offer group discounts for car wash?",
    time: "1 hour ago",
    status: "offline",
  },
  {
    id: "4",
    customer: mockCustomers[3],
    unread: 0,
    lastMessage: "Is the yoga class suitable for beginners?",
    time: "2 hours ago",
    status: "offline",
  },
]

export function DashboardContent() {
  const [activeTab, setActiveTab] = useState("overview")
  const [activeChat, setActiveChat] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  const [chatMessages, setChatMessages] = useState<Record<string, any[]>>({
    "1": [
      { id: 1, sender: "customer", text: "Hello, I need to reschedule my appointment.", time: "10:30 AM" },
      { id: 2, sender: "admin", text: "Hi Akmal, sure! When would you like to reschedule?", time: "10:32 AM" },
      { id: 3, sender: "customer", text: "Can I reschedule my appointment for tomorrow?", time: "10:35 AM" },
    ],
    "2": [
      { id: 1, sender: "customer", text: "I'd like to book a table for 4 people tonight.", time: "9:45 AM" },
      {
        id: 2,
        sender: "admin",
        text: "Hi Dilnoza, we have availability at 7:30 PM. Would that work?",
        time: "9:50 AM",
      },
      { id: 3, sender: "customer", text: "Yes, that's perfect. Thank you for the confirmation!", time: "9:55 AM" },
    ],
    "3": [
      { id: 1, sender: "customer", text: "Do you offer any discounts for regular customers?", time: "Yesterday" },
      {
        id: 2,
        sender: "admin",
        text: "Yes, we have a loyalty program. After 5 washes, you get 20% off.",
        time: "Yesterday",
      },
      { id: 3, sender: "customer", text: "Do you offer group discounts for car wash?", time: "1 hour ago" },
    ],
    "4": [
      { id: 1, sender: "customer", text: "What should I bring to the yoga class?", time: "Yesterday" },
      {
        id: 2,
        sender: "admin",
        text: "Just comfortable clothes and a water bottle. We provide mats and props.",
        time: "Yesterday",
      },
      { id: 3, sender: "customer", text: "Is the yoga class suitable for beginners?", time: "2 hours ago" },
    ],
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [customerFilter, setCustomerFilter] = useState("all")
  const { toast } = useToast()
  const { webApp, user } = useTelegram()

  const handleHapticFeedback = (type: "light" | "medium" | "heavy" = "light") => {
    webApp?.HapticFeedback?.impactOccurred(type)
  }

  const handleNotificationFeedback = (type: "success" | "error" | "warning") => {
    webApp?.HapticFeedback?.notificationOccurred(type)
  }

  const formatCurrency = (amount: number) => {
    return (amount / 1000000).toFixed(1) + "M UZS"
  }

  const handleSendMessage = () => {
    if (!activeChat || !message.trim()) return

    const newMessage = {
      id: chatMessages[activeChat].length + 1,
      sender: "admin",
      text: message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setChatMessages({
      ...chatMessages,
      [activeChat]: [...chatMessages[activeChat], newMessage],
    })

    setMessage("")
    handleNotificationFeedback("success")

    toast({
      title: "Message Sent",
      description: "Your message has been sent successfully.",
    })
  }

  const filteredCustomers = mockCustomers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      (customer.email && customer.email.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesFilter = customerFilter === "all" || customer.status === customerFilter
    return matchesSearch && matchesFilter
  })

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

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Welcome Banner */}
      <div className="rounded-lg bg-gradient-to-r from-primary to-primary-800 p-6 text-primary-foreground">
        <h1 className="text-2xl font-bold">Welcome back, {user?.first_name || "Admin"}! 👋</h1>
        <p className="text-primary-100">Manage your business bookings and services efficiently</p>
      </div>

      {/* Main Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">12</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-primary">+2</span> from yesterday
            </p>
          </CardContent>
        </Card>
        <Card className="border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">1,234</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-primary">+15%</span> from last week
            </p>
          </CardContent>
        </Card>
        <Card className="border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <CheckCircle className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">8</div>
            <p className="text-xs text-muted-foreground">Across 3 categories</p>
          </CardContent>
        </Card>
        <Card className="border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">$2,450</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-primary">+8%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(value) => {
          setActiveTab(value)
          handleHapticFeedback()
        }}
        className="space-y-4"
      >
        <TabsList className="grid grid-cols-4 bg-primary/10">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="analytics"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Analytics
          </TabsTrigger>
          <TabsTrigger
            value="customers"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Customers
          </TabsTrigger>
          <TabsTrigger
            value="chat"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Chat
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Quick Actions */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-primary">Quick Actions</CardTitle>
                <CardDescription>Manage your business efficiently</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  asChild
                  className="w-full justify-start bg-primary hover:bg-primary-700"
                  onClick={() => handleHapticFeedback()}
                >
                  <Link href="/add-service">
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Service
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="w-full justify-start border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  onClick={() => handleHapticFeedback()}
                >
                  <Link href="/bookings">
                    <Calendar className="mr-2 h-4 w-4" />
                    View All Bookings
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  onClick={() => {
                    setActiveTab("analytics")
                    handleHapticFeedback()
                  }}
                >
                  <BarChart3 className="mr-2 h-4 w-4" />
                  View Analytics
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  onClick={() => {
                    setActiveTab("customers")
                    handleHapticFeedback()
                  }}
                >
                  <Users className="mr-2 h-4 w-4" />
                  Manage Customers
                </Button>
              </CardContent>
            </Card>

            {/* Recent Bookings */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-primary">Recent Bookings</CardTitle>
                <CardDescription>Latest customer reservations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center space-x-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                        {booking.avatar}
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">{booking.customerName}</p>
                        <p className="text-sm text-muted-foreground">{booking.service}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="mr-1 h-3 w-3" />
                          {booking.time}
                        </div>
                        <Badge
                          variant={booking.status === "confirmed" ? "default" : "secondary"}
                          className={booking.status === "confirmed" ? "bg-primary" : ""}
                        >
                          {booking.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  asChild
                  onClick={() => handleHapticFeedback()}
                >
                  <Link href="/bookings">View All Bookings</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Business Overview */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Your Business Overview</CardTitle>
              <CardDescription>Active services across different categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-lg border border-primary/20 p-4 hover:bg-primary/5 transition-colors">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center">🍽️</div>
                    <div>
                      <p className="font-medium text-primary">Restaurant</p>
                      <p className="text-sm text-muted-foreground">2 active services</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg border border-primary/20 p-4 hover:bg-primary/5 transition-colors">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center">✂️</div>
                    <div>
                      <p className="font-medium text-primary">Beauty Salon</p>
                      <p className="text-sm text-muted-foreground">3 active services</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg border border-primary/20 p-4 hover:bg-primary/5 transition-colors">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center">🚗</div>
                    <div>
                      <p className="font-medium text-primary">Car Service</p>
                      <p className="text-sm text-muted-foreground">3 active services</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Business Analytics</CardTitle>
              <CardDescription>Track your business performance and insights</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Total Revenue</p>
                  <p className="text-2xl font-bold text-primary">
                    {formatCurrency(mockAnalytics.overview.totalRevenue)}
                  </p>
                  <p className="text-xs text-primary">+{mockAnalytics.overview.revenueGrowth}% from last month</p>
                </div>
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Total Bookings</p>
                  <p className="text-2xl font-bold text-primary">{mockAnalytics.overview.totalBookings}</p>
                  <p className="text-xs text-primary">+{mockAnalytics.overview.bookingsGrowth}% from last month</p>
                </div>
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Total Customers</p>
                  <p className="text-2xl font-bold text-primary">{mockAnalytics.overview.totalCustomers}</p>
                  <p className="text-xs text-primary">+{mockAnalytics.overview.customersGrowth}% from last month</p>
                </div>
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Average Rating</p>
                  <p className="text-2xl font-bold text-primary">{mockAnalytics.overview.averageRating}</p>
                  <p className="text-xs text-primary">+{mockAnalytics.overview.ratingChange} from last month</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-2 text-primary">Service Performance</h3>
                  <div className="space-y-4">
                    {mockAnalytics.servicePerformance.map((service, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg border border-primary/20"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-medium leading-none">{service.name}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{service.bookings} bookings</span>
                            <span>{formatCurrency(service.revenue)}</span>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              {service.rating}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-sm font-medium ${service.growth >= 0 ? "text-primary" : "text-red-600"}`}>
                            {service.growth >= 0 ? "+" : ""}
                            {service.growth}%
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2 text-primary">Peak Hours Analysis</h3>
                  <div className="space-y-4">
                    {mockAnalytics.timeSlots.map((slot, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium">{slot.time}</span>
                          <span className="text-muted-foreground">{slot.bookings} bookings</span>
                        </div>
                        <Progress value={slot.percentage} className="h-2 bg-primary/20 [&>div]:bg-primary" />
                        <p className="text-xs text-muted-foreground">{slot.percentage}% of total bookings</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <BarChart3 className="h-5 w-5" />
                  Revenue Trend
                </CardTitle>
                <CardDescription>Monthly revenue over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-6 gap-2 text-center">
                    {["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"].map((month, index) => (
                      <div key={month} className="space-y-2">
                        <p className="text-xs font-medium">{month}</p>
                        <div className="h-20 bg-primary/10 rounded flex items-end justify-center">
                          <div
                            className="bg-primary rounded-t w-full"
                            style={{ height: `${Math.random() * 80 + 20}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">{(Math.random() * 5 + 10).toFixed(1)}M</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-primary">Revenue Breakdown</CardTitle>
                <CardDescription>By service category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { category: "Gym & Fitness", revenue: 3900000, percentage: 24.8, color: "bg-primary" },
                    { category: "Car Services", revenue: 2800000, percentage: 17.8, color: "bg-primary-600" },
                    { category: "Restaurants", revenue: 2250000, percentage: 14.3, color: "bg-primary-700" },
                    { category: "Beauty & Wellness", revenue: 1600000, percentage: 10.2, color: "bg-primary-800" },
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{item.category}</span>
                        <span className="text-muted-foreground">
                          {formatCurrency(item.revenue)} ({item.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-primary/10 rounded-full h-2">
                        <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Customers Tab */}
        <TabsContent value="customers" className="space-y-4">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Customer Management</CardTitle>
              <CardDescription>Manage your customer relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 md:flex-row md:items-center mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                    <Input
                      placeholder="Search by name, phone, or email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <Select value={customerFilter} onValueChange={setCustomerFilter}>
                    <SelectTrigger className="w-[140px] border-primary/20">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="vip">VIP</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                {filteredCustomers.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No customers found</p>
                  </div>
                ) : (
                  filteredCustomers.map((customer) => (
                    <div
                      key={customer.id}
                      className="flex items-start justify-between border border-primary/20 rounded-lg p-4 hover:bg-primary/5 transition-colors"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-medium text-primary">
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
                                <MessageSquare className="h-4 w-4" />
                                {customer.email}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{customer.totalBookings} bookings</span>
                            <span>{formatCurrency(customer.totalSpent)} spent</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                          onClick={() => {
                            setActiveTab("chat")
                            setActiveChat(customer.id)
                            handleHapticFeedback()
                          }}
                        >
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Chat
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-primary">Customer Lifetime Value</CardTitle>
                <CardDescription>Average value per customer segment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5">
                  <span className="text-sm font-medium">VIP Customers</span>
                  <span className="text-sm font-bold text-primary">2.8M UZS</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5">
                  <span className="text-sm font-medium">Active Customers</span>
                  <span className="text-sm font-bold text-primary">1.2M UZS</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5">
                  <span className="text-sm font-medium">New Customers</span>
                  <span className="text-sm font-bold text-primary">450K UZS</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5">
                  <span className="text-sm font-medium">Overall Average</span>
                  <span className="text-sm font-bold text-primary">1.1M UZS</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-primary">Customer Acquisition</CardTitle>
                <CardDescription>How customers find your business</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { source: "Word of Mouth", count: 89, percentage: 47.1, color: "bg-primary" },
                  { source: "Social Media", count: 56, percentage: 29.6, color: "bg-primary-600" },
                  { source: "Online Search", count: 28, percentage: 14.8, color: "bg-primary-700" },
                  { source: "Direct Visit", count: 16, percentage: 8.5, color: "bg-primary-800" },
                ].map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{item.source}</span>
                      <span className="text-muted-foreground">
                        {item.count} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-primary/10 rounded-full h-2">
                      <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Chat Tab */}
        <TabsContent value="chat" className="space-y-4">
          <Card className="h-[600px] flex flex-col border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Customer Chat</CardTitle>
              <CardDescription>Communicate with your customers in real-time</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex overflow-hidden p-0">
              {/* Chat List */}
              <div className="w-1/3 border-r border-primary/20 overflow-y-auto">
                <div className="p-4">
                  <Input
                    placeholder="Search conversations..."
                    className="mb-4 border-primary/20 focus:border-primary"
                    onChange={(e) => setSearchTerm(e.target.value)}
                    value={searchTerm}
                  />
                  <div className="space-y-2">
                    {mockChats
                      .filter(
                        (chat) =>
                          chat.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          chat.lastMessage.toLowerCase().includes(searchTerm.toLowerCase()),
                      )
                      .map((chat) => (
                        <div
                          key={chat.id}
                          className={`flex items-start space-x-3 p-3 rounded-md cursor-pointer transition-colors ${
                            activeChat === chat.id ? "bg-primary/10 border border-primary/20" : "hover:bg-primary/5"
                          }`}
                          onClick={() => {
                            setActiveChat(chat.id)
                            handleHapticFeedback()
                          }}
                        >
                          <div className="relative">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="bg-primary/10 text-primary">
                                {chat.customer.avatar}
                              </AvatarFallback>
                            </Avatar>
                            {chat.status === "online" && (
                              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-primary border-2 border-background"></span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium truncate">{chat.customer.name}</p>
                              <p className="text-xs text-muted-foreground">{chat.time}</p>
                            </div>
                            <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                          </div>
                          {chat.unread > 0 && (
                            <div className="flex-shrink-0 h-5 w-5 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-xs text-primary-foreground">{chat.unread}</span>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 flex flex-col">
                {activeChat ? (
                  <>
                    {/* Chat Header */}
                    <div className="p-4 border-b border-primary/20 flex items-center justify-between bg-primary/5">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {mockChats.find((c) => c.id === activeChat)?.customer.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">
                            {mockChats.find((c) => c.id === activeChat)?.customer.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {mockChats.find((c) => c.id === activeChat)?.status === "online"
                              ? "🟢 Online"
                              : "⚫ Offline"}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:bg-primary/10"
                        onClick={() => handleHapticFeedback()}
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {chatMessages[activeChat]?.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${msg.sender === "admin" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[70%] rounded-lg p-3 ${
                              msg.sender === "admin"
                                ? "bg-primary text-primary-foreground"
                                : "bg-primary/10 border border-primary/20"
                            }`}
                          >
                            <p className="text-sm">{msg.text}</p>
                            <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Message Input */}
                    <div className="p-4 border-t border-primary/20 bg-primary/5">
                      <div className="flex space-x-2">
                        <Input
                          placeholder="Type your message..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="border-primary/20 focus:border-primary"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault()
                              handleSendMessage()
                            }
                          }}
                        />
                        <Button onClick={handleSendMessage} className="bg-primary hover:bg-primary-700">
                          Send
                        </Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <MessageSquare className="h-12 w-12 text-primary mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-primary">Select a conversation</h3>
                      <p className="text-muted-foreground">Choose a customer to start chatting</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
