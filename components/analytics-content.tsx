"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  TrendingUp,
  TrendingDown,
  Users,
  Calendar,
  DollarSign,
  Star,
  Clock,
  Target,
  BarChart3,
  MessageSquare,
} from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"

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
    { name: "Elite Beauty Salon", bookings: 32, revenue: 1600000, rating: 4.5, growth: -2.3 },
    { name: "Grand Hotel", bookings: 23, revenue: 4600000, rating: 4.7, growth: 5.8 },
  ],
  timeSlots: [
    { time: "09:00-12:00", bookings: 45, percentage: 19.2 },
    { time: "12:00-15:00", bookings: 67, percentage: 28.6 },
    { time: "15:00-18:00", bookings: 89, percentage: 38.0 },
    { time: "18:00-21:00", bookings: 33, percentage: 14.1 },
  ],
  customerInsights: {
    repeatCustomers: 67,
    newCustomers: 122,
    averageBookingValue: 67307,
    customerSatisfaction: 94,
  },
}

export function AnalyticsContent() {
  const [timeRange, setTimeRange] = useState("30d")

  const formatCurrency = (amount: number) => {
    return (amount / 1000000).toFixed(1) + "M UZS"
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">Track your business performance and insights</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 3 months</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(mockAnalytics.overview.totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />+{mockAnalytics.overview.revenueGrowth}%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.overview.totalBookings}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />+{mockAnalytics.overview.bookingsGrowth}%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.overview.totalCustomers}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />+{mockAnalytics.overview.customersGrowth}%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.overview.averageRating}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />+{mockAnalytics.overview.ratingChange}
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="services">Service Performance</TabsTrigger>
          <TabsTrigger value="time">Time Analysis</TabsTrigger>
          <TabsTrigger value="business">Business Insights</TabsTrigger>
          <TabsTrigger value="chat">Chat Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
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
                        <div className="h-20 bg-muted rounded flex items-end justify-center">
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

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Services</CardTitle>
                <CardDescription>Services with highest booking rates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAnalytics.servicePerformance.slice(0, 3).map((service, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none">{service.name}</p>
                        <p className="text-sm text-muted-foreground">{service.bookings} bookings</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{formatCurrency(service.revenue)}</p>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-muted-foreground">{service.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Service Performance</CardTitle>
              <CardDescription>Compare performance across all your services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockAnalytics.servicePerformance.map((service, index) => (
                  <div key={index} className="flex items-center justify-between">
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
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <p className={`text-sm font-medium ${service.growth >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {service.growth >= 0 ? "+" : ""}
                          {service.growth}%
                        </p>
                      </div>
                      {service.growth >= 0 ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="time" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Peak Hours Analysis
                </CardTitle>
                <CardDescription>Booking distribution throughout the day</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockAnalytics.timeSlots.map((slot, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{slot.time}</span>
                      <span className="text-muted-foreground">{slot.bookings} bookings</span>
                    </div>
                    <Progress value={slot.percentage} className="h-2" />
                    <p className="text-xs text-muted-foreground">{slot.percentage}% of total bookings</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Booking Trends
                </CardTitle>
                <CardDescription>Weekly booking patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-7 gap-2 text-center">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                      <div key={day} className="space-y-2">
                        <p className="text-xs font-medium">{day}</p>
                        <div className="h-20 bg-muted rounded flex items-end justify-center">
                          <div
                            className="bg-primary rounded-t w-full"
                            style={{ height: `${Math.random() * 80 + 20}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">{Math.floor(Math.random() * 40 + 10)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="business" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Business Goals
                </CardTitle>
                <CardDescription>Track your business objectives</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Monthly Revenue Target</span>
                    <span className="text-sm text-muted-foreground">15.7M / 20M UZS</span>
                  </div>
                  <Progress value={78.5} className="h-2" />
                  <p className="text-xs text-muted-foreground">78.5% of monthly target achieved</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Customer Acquisition</span>
                    <span className="text-sm text-muted-foreground">189 / 250</span>
                  </div>
                  <Progress value={75.6} className="h-2" />
                  <p className="text-xs text-muted-foreground">75.6% of customer target achieved</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Service Expansion</span>
                    <span className="text-sm text-muted-foreground">6 / 10 services</span>
                  </div>
                  <Progress value={60} className="h-2" />
                  <p className="text-xs text-muted-foreground">60% of service expansion goal</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Market Analysis
                </CardTitle>
                <CardDescription>Your position in the market</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Market Share</span>
                  <span className="text-sm font-bold text-blue-600">12.3%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Competitor Analysis</span>
                  <span className="text-sm font-bold text-green-600">Above Average</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Growth Rate</span>
                  <span className="text-sm font-bold text-purple-600">+15.2%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Customer Retention</span>
                  <span className="text-sm font-bold text-orange-600">87%</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Revenue Breakdown by Service Category</CardTitle>
              <CardDescription>See which service types generate the most revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { category: "Gym & Fitness", revenue: 3900000, percentage: 24.8, color: "bg-blue-500" },
                  { category: "Hotels & Accommodation", revenue: 4600000, percentage: 29.2, color: "bg-purple-500" },
                  { category: "Car Services", revenue: 2800000, percentage: 17.8, color: "bg-green-500" },
                  { category: "Restaurants", revenue: 2250000, percentage: 14.3, color: "bg-orange-500" },
                  { category: "Beauty & Wellness", revenue: 1600000, percentage: 10.2, color: "bg-pink-500" },
                  { category: "Education & Tutoring", revenue: 600000, percentage: 3.8, color: "bg-yellow-500" },
                ].map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{item.category}</span>
                      <span className="text-muted-foreground">
                        {formatCurrency(item.revenue)} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chat" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Chat Statistics
                </CardTitle>
                <CardDescription>Customer communication metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Conversations</span>
                  <span className="text-sm font-bold">1,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Average Response Time</span>
                  <span className="text-sm font-bold text-green-600">2.3 minutes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Customer Satisfaction</span>
                  <span className="text-sm font-bold text-blue-600">94.2%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Resolved Issues</span>
                  <span className="text-sm font-bold text-purple-600">98.7%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Communication Channels</CardTitle>
                <CardDescription>How customers prefer to reach you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { channel: "Telegram", count: 567, percentage: 45.5, color: "bg-blue-500" },
                  { channel: "WhatsApp", count: 423, percentage: 33.9, color: "bg-green-500" },
                  { channel: "Phone Calls", count: 187, percentage: 15.0, color: "bg-orange-500" },
                  { channel: "Email", count: 70, percentage: 5.6, color: "bg-purple-500" },
                ].map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{item.channel}</span>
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
              <CardTitle>Recent Customer Inquiries</CardTitle>
              <CardDescription>Latest customer messages and support requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    customer: "Akmal Karimov",
                    message: "Can I reschedule my appointment for tomorrow?",
                    time: "2 minutes ago",
                    status: "pending",
                  },
                  {
                    customer: "Dilnoza Usmanova",
                    message: "What are your opening hours on weekends?",
                    time: "15 minutes ago",
                    status: "resolved",
                  },
                  {
                    customer: "Bobur Toshev",
                    message: "Do you offer group discounts for car wash?",
                    time: "1 hour ago",
                    status: "resolved",
                  },
                  {
                    customer: "Malika Nazarova",
                    message: "Is the yoga class suitable for beginners?",
                    time: "2 hours ago",
                    status: "resolved",
                  },
                ].map((inquiry, index) => (
                  <div key={index} className="flex items-start space-x-4 p-3 border rounded-lg">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                      {inquiry.customer
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{inquiry.customer}</p>
                        <Badge variant={inquiry.status === "pending" ? "secondary" : "default"} className="text-xs">
                          {inquiry.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{inquiry.message}</p>
                      <p className="text-xs text-muted-foreground">{inquiry.time}</p>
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
