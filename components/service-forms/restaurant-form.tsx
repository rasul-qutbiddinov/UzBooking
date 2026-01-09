"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Upload, MapPin, Clock } from "lucide-react"

interface RestaurantFormProps {
  onSubmit?: (serviceName: string) => void
}

export function RestaurantForm({ onSubmit }: RestaurantFormProps) {
  const [tables, setTables] = useState<string[]>([])
  const [newTable, setNewTable] = useState("")
  const [workingDays, setWorkingDays] = useState<string[]>([])

  const addTable = () => {
    if (newTable.trim() && !tables.includes(newTable.trim())) {
      setTables([...tables, newTable.trim()])
      setNewTable("")
    }
  }

  const removeTable = (table: string) => {
    setTables(tables.filter((t) => t !== table))
  }

  const toggleWorkingDay = (day: string) => {
    setWorkingDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]))
  }

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)
    const restaurantName = formData.get("restaurant-name") as string
    onSubmit?.(restaurantName || "Restaurant Service")
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {/* Basic Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="restaurant-name">Restaurant Name</Label>
          <Input id="restaurant-name" placeholder="Enter restaurant name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cuisine-type">Cuisine Type</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select cuisine type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="uzbek">Uzbek</SelectItem>
              <SelectItem value="italian">Italian</SelectItem>
              <SelectItem value="asian">Asian</SelectItem>
              <SelectItem value="fast-food">Fast Food</SelectItem>
              <SelectItem value="cafe">Café</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tables Management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Table Management</CardTitle>
          <CardDescription>Add and manage your restaurant tables</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Table name/number (e.g., Table 1, VIP-A)"
              value={newTable}
              onChange={(e) => setNewTable(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTable())}
            />
            <Button type="button" onClick={addTable}>
              Add Table
            </Button>
          </div>
          {tables.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tables.map((table) => (
                <Badge key={table} variant="secondary" className="flex items-center gap-1">
                  {table}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeTable(table)} />
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Working Hours */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Working Hours
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Working Days</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {days.map((day) => (
                <Button
                  key={day}
                  type="button"
                  variant={workingDays.includes(day) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleWorkingDay(day)}
                >
                  {day.slice(0, 3)}
                </Button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="opening-time">Opening Time</Label>
              <Input id="opening-time" type="time" defaultValue="09:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="closing-time">Closing Time</Label>
              <Input id="closing-time" type="time" defaultValue="22:00" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location */}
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

      {/* Menu & Gallery */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Menu Upload</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">Upload your menu (PDF, JPG, PNG)</p>
              <Button variant="outline" size="sm">
                Choose File
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Image Gallery</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">Upload restaurant photos</p>
              <Button variant="outline" size="sm">
                Choose Images
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment & Notifications */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="payment-type">Payment Methods</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select payment methods" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cash">Cash Only</SelectItem>
              <SelectItem value="payme">Payme</SelectItem>
              <SelectItem value="click">Click</SelectItem>
              <SelectItem value="all">All Methods</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="telegram">Telegram Notification</Label>
          <Input id="telegram" placeholder="@username or Telegram ID" />
        </div>
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-4 pt-6">
        <Button type="submit" className="flex-1">
          Create Restaurant Service
        </Button>
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
      </div>
    </form>
  )
}
