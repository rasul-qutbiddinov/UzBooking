"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Upload, MapPin, Clock, Plus, Bed } from "lucide-react"

interface RoomType {
  id: string
  name: string
  quantity: number
  hourlyRate: number
  dailyRate: number
  amenities: string[]
}

export function HotelForm() {
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([])

  const addRoomType = () => {
    const newRoomType: RoomType = {
      id: Date.now().toString(),
      name: "",
      quantity: 1,
      hourlyRate: 0,
      dailyRate: 0,
      amenities: [],
    }
    setRoomTypes([...roomTypes, newRoomType])
  }

  const updateRoomType = (id: string, field: keyof RoomType, value: string | number) => {
    setRoomTypes(roomTypes.map((room) => (room.id === id ? { ...room, [field]: value } : room)))
  }

  const removeRoomType = (id: string) => {
    setRoomTypes(roomTypes.filter((r) => r.id !== id))
  }

  return (
    <form className="space-y-6">
      {/* Basic Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="property-name">Property Name</Label>
          <Input id="property-name" placeholder="Enter hotel/apartment name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="property-type">Property Type</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select property type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hotel">Hotel</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="guesthouse">Guest House</SelectItem>
              <SelectItem value="hostel">Hostel</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Room Types */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Bed className="h-5 w-5" />
            Room Types
          </CardTitle>
          <CardDescription>Define your room types with pricing and amenities</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button type="button" onClick={addRoomType} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Room Type
          </Button>

          {roomTypes.map((room) => (
            <div key={room.id} className="p-4 border rounded-lg space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>Room Name</Label>
                  <Input
                    placeholder="Standard, Deluxe, Suite"
                    value={room.name}
                    onChange={(e) => updateRoomType(room.id, "name", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Number of Rooms</Label>
                  <Input
                    type="number"
                    value={room.quantity}
                    onChange={(e) => updateRoomType(room.id, "quantity", Number.parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="flex items-end">
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeRoomType(room.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Hourly Rate (UZS)</Label>
                  <Input
                    type="number"
                    value={room.hourlyRate}
                    onChange={(e) => updateRoomType(room.id, "hourlyRate", Number.parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Daily Rate (UZS)</Label>
                  <Input
                    type="number"
                    value={room.dailyRate}
                    onChange={(e) => updateRoomType(room.id, "dailyRate", Number.parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Cleaning Time */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Cleaning & Check-in Times
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="cleaning-time">Cleaning Time (minutes)</Label>
              <Input id="cleaning-time" type="number" defaultValue="30" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkin-time">Check-in Time</Label>
              <Input id="checkin-time" type="time" defaultValue="14:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkout-time">Check-out Time</Label>
              <Input id="checkout-time" type="time" defaultValue="12:00" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location & Gallery */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Location
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea id="address" placeholder="Enter full address" className="min-h-[80px]" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="Tashkent" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="district">District</Label>
                <Input id="district" placeholder="Yunusabad" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Gallery</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">Upload property photos</p>
              <Button variant="outline" size="sm">
                Choose Images
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Amenities */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Property Amenities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="wifi">WiFi</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="WiFi availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="free">Free WiFi</SelectItem>
                  <SelectItem value="paid">Paid WiFi</SelectItem>
                  <SelectItem value="none">No WiFi</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="parking">Parking</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Parking availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="free">Free Parking</SelectItem>
                  <SelectItem value="paid">Paid Parking</SelectItem>
                  <SelectItem value="none">No Parking</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="breakfast">Breakfast</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Breakfast option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="included">Included</SelectItem>
                  <SelectItem value="paid">Available (Paid)</SelectItem>
                  <SelectItem value="none">Not Available</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Telegram Notification */}
      <div className="space-y-2">
        <Label htmlFor="telegram">Telegram Notification</Label>
        <Input id="telegram" placeholder="@username or Telegram ID for booking notifications" />
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-4 pt-6">
        <Button type="submit" className="flex-1">
          Create Hotel Service
        </Button>
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
      </div>
    </form>
  )
}
