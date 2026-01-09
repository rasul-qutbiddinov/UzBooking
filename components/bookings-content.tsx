"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CalendarIcon,
  Clock,
  User,
  Phone,
  MapPin,
  MoreHorizontal,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import { format } from "date-fns"
import { useToast } from "@/hooks/use-toast"

interface Booking {
  id: string
  customerName: string
  customerPhone: string
  customerAvatar: string
  serviceName: string
  serviceType: string
  date: string
  time: string
  duration: number
  status: "confirmed" | "pending" | "cancelled" | "completed"
  price: number
  notes?: string
  location?: string
}

const mockBookings: Booking[] = [
  {
    id: "1",
    customerName: "Akmal Karimov",
    customerPhone: "+998901234567",
    customerAvatar: "AK",
    serviceName: "Hair Cut & Styling",
    serviceType: "beauty",
    date: "2024-01-25",
    time: "10:00",
    duration: 60,
    status: "confirmed",
    price: 150000,
    notes: "Regular customer, prefers short cut",
    location: "Elite Beauty Salon",
  },
  {
    id: "2",
    customerName: "Dilnoza Usmanova",
    customerPhone: "+998907654321",
    customerAvatar: "DU",
    serviceName: "Table for 4",
    serviceType: "restaurant",
    date: "2024-01-25",
    time: "12:30",
    duration: 120,
    status: "pending",
    price: 0,
    notes: "Birthday celebration",
    location: "Bella Vista Restaurant",
  },
  {
    id: "3",
    customerName: "Bobur Toshev",
    customerPhone: "+998909876543",
    customerAvatar: "BT",
    serviceName: "Car Wash Premium",
    serviceType: "car",
    date: "2024-01-25",
    time: "14:00",
    duration: 45,
    status: "confirmed",
    price: 80000,
    location: "AutoCare Service Center",
  },
  {
    id: "4",
    customerName: "Malika Nazarova",
    customerPhone: "+998905432109",
    customerAvatar: "MN",
    serviceName: "Yoga Class",
    serviceType: "gym",
    date: "2024-01-25",
    time: "18:00",
    duration: 90,
    status: "confirmed",
    price: 50000,
    location: "PowerFit Gym",
  },
  {
    id: "5",
    customerName: "Sardor Abdullayev",
    customerPhone: "+998901111111",
    customerAvatar: "SA",
    serviceName: "English Lesson",
    serviceType: "tutoring",
    date: "2024-01-26",
    time: "16:00",
    duration: 60,
    status: "completed",
    price: 100000,
    location: "Online",
  },
  {
    id: "6",
    customerName: "Nigora Rashidova",
    customerPhone: "+998902222222",
    customerAvatar: "NR",
    serviceName: "Deluxe Room",
    serviceType: "hotel",
    date: "2024-01-24",
    time: "15:00",
    duration: 1440, // 24 hours
    status: "cancelled",
    price: 500000,
    location: "Grand Hotel Tashkent",
  },
]

export function BookingsContent() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<Date>()
  const [selectedTab, setSelectedTab] = useState("all")
  const { toast } = useToast()

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.serviceName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter
    const matchesDate = !dateFilter || booking.date === format(dateFilter, "yyyy-MM-dd")
    const matchesTab = selectedTab === "all" || booking.status === selectedTab
    return matchesSearch && matchesStatus && matchesDate && matchesTab
  })

  const updateBookingStatus = (id: string, newStatus: "confirmed" | "cancelled" | "completed") => {
    setBookings(bookings.map((booking) => (booking.id === id ? { ...booking, status: newStatus } : booking)))
    toast({
      title: "Booking Updated",
      description: `Booking status changed to ${newStatus}.`,
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <AlertCircle className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const getServiceEmoji = (type: string) => {
    const emojis: Record<string, string> = {
      restaurant: "🍽️",
      beauty: "✂️",
      gym: "🏋️",
      tutoring: "🧑‍🏫",
      hotel: "🏨",
      car: "🚗",
      photography: "📸",
    }
    return emojis[type] || "📋"
  }

  const formatDuration = (minutes: number) => {
    if (minutes >= 1440) return `${Math.floor(minutes / 1440)} day(s)`
    if (minutes >= 60) return `${Math.floor(minutes / 60)}h ${minutes % 60}m`
    return `${minutes}m`
  }

  const getBookingCounts = () => {
    return {
      all: bookings.length,
      pending: bookings.filter((b) => b.status === "pending").length,
      confirmed: bookings.filter((b) => b.status === "confirmed").length,
      completed: bookings.filter((b) => b.status === "completed").length,
      cancelled: bookings.filter((b) => b.status === "cancelled").length,
    }
  }

  const counts = getBookingCounts()

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bookings</h1>
        <p className="text-muted-foreground">Manage all your customer bookings and reservations</p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filter Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by customer or service..."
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-[140px] justify-start">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateFilter ? format(dateFilter, "MMM dd") : "Pick date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={dateFilter} onSelect={setDateFilter} initialFocus />
                </PopoverContent>
              </Popover>
              {(dateFilter || statusFilter !== "all") && (
                <Button
                  variant="ghost"
                  onClick={() => {
                    setDateFilter(undefined)
                    setStatusFilter("all")
                  }}
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Booking Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({counts.pending})</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed ({counts.confirmed})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({counts.completed})</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled ({counts.cancelled})</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="space-y-4">
          {filteredBookings.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <div className="text-center">
                  <h3 className="text-lg font-semibold">No bookings found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm || statusFilter !== "all" || dateFilter
                      ? "Try adjusting your filters"
                      : "No bookings available for this status"}
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => (
                <Card key={booking.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-lg font-medium">
                          {booking.customerAvatar}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{booking.customerName}</h3>
                            <Badge className={getStatusColor(booking.status)}>
                              {getStatusIcon(booking.status)}
                              <span className="ml-1">{booking.status}</span>
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Phone className="h-4 w-4" />
                              {booking.customerPhone}
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-base">{getServiceEmoji(booking.serviceType)}</span>
                              {booking.serviceName}
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <CalendarIcon className="h-4 w-4" />
                              {format(new Date(booking.date), "MMM dd, yyyy")}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {booking.time} ({formatDuration(booking.duration)})
                            </div>
                            {booking.location && (
                              <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {booking.location}
                              </div>
                            )}
                          </div>
                          {booking.notes && (
                            <p className="text-sm text-muted-foreground italic">Note: {booking.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {booking.price > 0 && (
                          <div className="text-right">
                            <p className="font-semibold">{booking.price.toLocaleString()} UZS</p>
                          </div>
                        )}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {booking.status === "pending" && (
                              <>
                                <DropdownMenuItem onClick={() => updateBookingStatus(booking.id, "confirmed")}>
                                  <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                                  Confirm
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => updateBookingStatus(booking.id, "cancelled")}>
                                  <XCircle className="mr-2 h-4 w-4 text-red-600" />
                                  Cancel
                                </DropdownMenuItem>
                              </>
                            )}
                            {booking.status === "confirmed" && (
                              <DropdownMenuItem onClick={() => updateBookingStatus(booking.id, "completed")}>
                                <CheckCircle className="mr-2 h-4 w-4 text-blue-600" />
                                Mark Complete
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem>
                              <User className="mr-2 h-4 w-4" />
                              Contact Customer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
