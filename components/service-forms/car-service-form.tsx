"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Upload, MapPin, Clock, Plus, Car } from "lucide-react"

interface Service {
  id: string
  name: string
  duration: number
  price: number
  description: string
}

export function CarServiceForm() {
  const [services, setServices] = useState<Service[]>([])

  const addService = () => {
    const newService: Service = {
      id: Date.now().toString(),
      name: "",
      duration: 30,
      price: 0,
      description: "",
    }
    setServices([...services, newService])
  }

  const updateService = (id: string, field: keyof Service, value: string | number) => {
    setServices(services.map((service) => (service.id === id ? { ...service, [field]: value } : service)))
  }

  const removeService = (id: string) => {
    setServices(services.filter((s) => s.id !== id))
  }

  return (
    <form className="space-y-6">
      {/* Basic Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="service-name">Service Center Name</Label>
          <Input id="service-name" placeholder="Enter service center name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="service-type">Service Type</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select service type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="wash">Car Wash</SelectItem>
              <SelectItem value="repair">Auto Repair</SelectItem>
              <SelectItem value="inspection">Car Inspection</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="detailing">Car Detailing</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Services Offered */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Car className="h-5 w-5" />
            Services Offered
          </CardTitle>
          <CardDescription>Define your car services with pricing and duration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button type="button" onClick={addService} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Service
          </Button>

          {services.map((service) => (
            <div key={service.id} className="p-4 border rounded-lg space-y-4">
              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <Label>Service Name</Label>
                  <Input
                    placeholder="Exterior Wash, Oil Change"
                    value={service.name}
                    onChange={(e) => updateService(service.id, "name", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Duration (minutes)</Label>
                  <Input
                    type="number"
                    value={service.duration}
                    onChange={(e) => updateService(service.id, "duration", Number.parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Price (UZS)</Label>
                  <Input
                    type="number"
                    value={service.price}
                    onChange={(e) => updateService(service.id, "price", Number.parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="flex items-end">
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeService(service.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Service Description</Label>
                <Textarea
                  placeholder="Describe what's included in this service"
                  value={service.description}
                  onChange={(e) => updateService(service.id, "description", e.target.value)}
                  className="min-h-[60px]"
                />
              </div>
            </div>
          ))}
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
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="opening-time">Opening Time</Label>
              <Input id="opening-time" type="time" defaultValue="08:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="closing-time">Closing Time</Label>
              <Input id="closing-time" type="time" defaultValue="18:00" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="lunch-break">Lunch Break</Label>
            <div className="grid gap-2 md:grid-cols-2">
              <Input type="time" placeholder="From" defaultValue="12:00" />
              <Input type="time" placeholder="To" defaultValue="13:00" />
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
            <div className="space-y-2">
              <Label htmlFor="parking-info">Parking Information</Label>
              <Textarea
                id="parking-info"
                placeholder="Describe parking availability and instructions"
                className="min-h-[60px]"
              />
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
              <p className="text-sm text-muted-foreground mb-2">Upload service center photos</p>
              <Button variant="outline" size="sm">
                Choose Images
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Additional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="capacity">Daily Capacity</Label>
              <Input id="capacity" type="number" placeholder="Number of cars per day" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="payment-methods">Payment Methods</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select payment methods" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash Only</SelectItem>
                  <SelectItem value="card">Card Only</SelectItem>
                  <SelectItem value="both">Cash & Card</SelectItem>
                  <SelectItem value="all">All Methods</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="special-notes">Special Notes</Label>
            <Textarea
              id="special-notes"
              placeholder="Any special instructions or requirements for customers"
              className="min-h-[80px]"
            />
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
          Create Car Service
        </Button>
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
      </div>
    </form>
  )
}
