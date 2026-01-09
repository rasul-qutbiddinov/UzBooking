"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Upload, MapPin, Clock, Camera } from "lucide-react"

export function PhotographyForm() {
  return (
    <form className="space-y-6">
      {/* Basic Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="photographer-name">Photographer Name</Label>
          <Input id="photographer-name" placeholder="Enter photographer name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="service-type">Service Type</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select service type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="portrait">Portrait Photography</SelectItem>
              <SelectItem value="wedding">Wedding Photography</SelectItem>
              <SelectItem value="event">Event Photography</SelectItem>
              <SelectItem value="studio">Studio Photography</SelectItem>
              <SelectItem value="commercial">Commercial Photography</SelectItem>
              <SelectItem value="videography">Videography</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Service Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Service Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch id="video-option" />
            <Label htmlFor="video-option">Video Services Available</Label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="session-duration">Session Duration (hours)</Label>
              <Input id="session-duration" type="number" step="0.5" placeholder="2" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo-count">Number of Photos</Label>
              <Input id="photo-count" type="number" placeholder="50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="editing-time">Editing Time (days)</Label>
              <Input id="editing-time" type="number" placeholder="7" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service-description">Service Description</Label>
            <Textarea
              id="service-description"
              placeholder="Describe your photography style and what's included"
              className="min-h-[100px]"
            />
          </div>
        </CardContent>
      </Card>

      {/* Pricing */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Pricing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="hourly-rate">Hourly Rate (UZS)</Label>
              <Input id="hourly-rate" type="number" placeholder="200000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="half-day">Half Day Package (UZS)</Label>
              <Input id="half-day" type="number" placeholder="800000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="full-day">Full Day Package (UZS)</Label>
              <Input id="full-day" type="number" placeholder="1500000" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="additional-hour">Additional Hour Rate (UZS)</Label>
              <Input id="additional-hour" type="number" placeholder="150000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rush-delivery">Rush Delivery Fee (UZS)</Label>
              <Input id="rush-delivery" type="number" placeholder="100000" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Booking Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Availability
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="available-from">Available From</Label>
              <Input id="available-from" type="time" defaultValue="09:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="available-until">Available Until</Label>
              <Input id="available-until" type="time" defaultValue="18:00" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="advance-booking">Advance Booking Required (days)</Label>
            <Input id="advance-booking" type="number" placeholder="3" />
          </div>
        </CardContent>
      </Card>

      {/* Equipment & Studio */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Equipment & Studio</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="equipment">Equipment List</Label>
            <Textarea
              id="equipment"
              placeholder="List your cameras, lenses, lighting equipment, etc."
              className="min-h-[80px]"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="studio-available">Studio Available</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Studio availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes, I have a studio</SelectItem>
                  <SelectItem value="no">No studio</SelectItem>
                  <SelectItem value="rental">Can arrange studio rental</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="travel-distance">Travel Distance (km)</Label>
              <Input id="travel-distance" type="number" placeholder="50" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location & Portfolio */}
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
              <Label htmlFor="base-location">Base Location</Label>
              <Textarea
                id="base-location"
                placeholder="Your studio or base location address"
                className="min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service-areas">Service Areas</Label>
              <Textarea id="service-areas" placeholder="Areas where you provide services" className="min-h-[60px]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Portfolio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">Upload your best work samples</p>
              <Button variant="outline" size="sm">
                Choose Images
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Experience & Credentials */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Experience & Credentials</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="experience-years">Years of Experience</Label>
              <Input id="experience-years" type="number" placeholder="5" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialization">Specialization</Label>
              <Input id="specialization" placeholder="Wedding, Portrait, Commercial" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="achievements">Awards & Achievements</Label>
            <Textarea
              id="achievements"
              placeholder="List any awards, certifications, or notable achievements"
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
          Create Photography Service
        </Button>
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
      </div>
    </form>
  )
}
