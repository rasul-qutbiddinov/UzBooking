"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Upload, MapPin, Clock, Plus, User } from "lucide-react"

interface Staff {
  id: string
  name: string
  role: string
  specialties: string[]
}

interface Service {
  id: string
  name: string
  duration: number
  price: number
}

export function BeautySalonForm() {
  const [staff, setStaff] = useState<Staff[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [newStaffName, setNewStaffName] = useState("")
  const [newStaffRole, setNewStaffRole] = useState("")

  const addStaff = () => {
    if (newStaffName.trim() && newStaffRole.trim()) {
      const newStaff: Staff = {
        id: Date.now().toString(),
        name: newStaffName.trim(),
        role: newStaffRole.trim(),
        specialties: [],
      }
      setStaff([...staff, newStaff])
      setNewStaffName("")
      setNewStaffRole("")
    }
  }

  const removeStaff = (id: string) => {
    setStaff(staff.filter((s) => s.id !== id))
  }

  const addService = () => {
    const newService: Service = {
      id: Date.now().toString(),
      name: "",
      duration: 30,
      price: 0,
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
          <Label htmlFor="salon-name">Salon Name</Label>
          <Input id="salon-name" placeholder="Enter salon name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="salon-type">Salon Type</Label>
          <Input id="salon-type" placeholder="Beauty Salon, Barbershop, Spa" />
        </div>
      </div>

      {/* Staff Management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <User className="h-5 w-5" />
            Staff Management
          </CardTitle>
          <CardDescription>Add your staff members and their specialties</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2 md:grid-cols-3">
            <Input placeholder="Staff name" value={newStaffName} onChange={(e) => setNewStaffName(e.target.value)} />
            <Input
              placeholder="Role (Hairstylist, Barber, etc.)"
              value={newStaffRole}
              onChange={(e) => setNewStaffRole(e.target.value)}
            />
            <Button type="button" onClick={addStaff}>
              <Plus className="h-4 w-4 mr-2" />
              Add Staff
            </Button>
          </div>

          {staff.length > 0 && (
            <div className="space-y-2">
              {staff.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeStaff(member.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Services Offered */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Services Offered</CardTitle>
          <CardDescription>Define your services with pricing and duration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button type="button" onClick={addService} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Service
          </Button>

          {services.map((service) => (
            <div key={service.id} className="grid gap-4 md:grid-cols-4 p-4 border rounded-lg">
              <div className="space-y-2">
                <Label>Service Name</Label>
                <Input
                  placeholder="Hair Cut, Manicure, etc."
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
              <Input id="opening-time" type="time" defaultValue="09:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="closing-time">Closing Time</Label>
              <Input id="closing-time" type="time" defaultValue="19:00" />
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Gallery</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">Upload salon photos</p>
              <Button variant="outline" size="sm">
                Choose Images
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Telegram Notification */}
      <div className="space-y-2">
        <Label htmlFor="telegram">Telegram Notification</Label>
        <Input id="telegram" placeholder="@username or Telegram ID for booking notifications" />
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-4 pt-6">
        <Button type="submit" className="flex-1">
          Create Beauty Salon Service
        </Button>
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
      </div>
    </form>
  )
}
