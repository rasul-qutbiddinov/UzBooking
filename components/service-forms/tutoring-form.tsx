"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Upload, MapPin, Clock, GraduationCap } from "lucide-react"

export function TutoringForm() {
  return (
    <form className="space-y-6">
      {/* Basic Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="english">English</SelectItem>
              <SelectItem value="math">Mathematics</SelectItem>
              <SelectItem value="physics">Physics</SelectItem>
              <SelectItem value="chemistry">Chemistry</SelectItem>
              <SelectItem value="biology">Biology</SelectItem>
              <SelectItem value="programming">Programming</SelectItem>
              <SelectItem value="ielts">IELTS Preparation</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="teacher-name">Teacher Name</Label>
          <Input id="teacher-name" placeholder="Enter teacher name" />
        </div>
      </div>

      {/* Course Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />
            Course Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="course-level">Course Level</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="all-levels">All Levels</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="group-size">Max Group Size</Label>
              <Input id="group-size" type="number" placeholder="5" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="course-description">Course Description</Label>
            <Textarea
              id="course-description"
              placeholder="Describe your course content and teaching methodology"
              className="min-h-[100px]"
            />
          </div>
        </CardContent>
      </Card>

      {/* Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Class Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="class-day">Class Day</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select day" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monday">Monday</SelectItem>
                  <SelectItem value="tuesday">Tuesday</SelectItem>
                  <SelectItem value="wednesday">Wednesday</SelectItem>
                  <SelectItem value="thursday">Thursday</SelectItem>
                  <SelectItem value="friday">Friday</SelectItem>
                  <SelectItem value="saturday">Saturday</SelectItem>
                  <SelectItem value="sunday">Sunday</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="class-time">Class Time</Label>
              <Input id="class-time" type="time" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (hours)</Label>
              <Input id="duration" type="number" step="0.5" placeholder="1.5" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Online/Offline Toggle */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Teaching Format</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch id="online-mode" />
            <Label htmlFor="online-mode">Online Classes Available</Label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="platform">Online Platform</Label>
              <Input id="platform" placeholder="Zoom, Google Meet, etc." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="meeting-link">Meeting Link/ID</Label>
              <Input id="meeting-link" placeholder="Zoom link or meeting ID" />
            </div>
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
              <Input id="hourly-rate" type="number" placeholder="100000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="monthly-package">Monthly Package (UZS)</Label>
              <Input id="monthly-package" type="number" placeholder="800000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="trial-lesson">Trial Lesson (UZS)</Label>
              <Input id="trial-lesson" type="number" placeholder="50000" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location & Materials */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Location (For Offline Classes)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea id="address" placeholder="Enter address for offline classes" className="min-h-[80px]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Course Materials</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">Upload course materials (PDF, images)</p>
              <Button variant="outline" size="sm">
                Choose Files
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Teacher Credentials */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Teacher Credentials</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="education">Education Background</Label>
              <Input id="education" placeholder="University, Degree" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience">Teaching Experience</Label>
              <Input id="experience" placeholder="5 years" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="certifications">Certifications</Label>
            <Textarea
              id="certifications"
              placeholder="List relevant certifications and achievements"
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
          Create Tutoring Service
        </Button>
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
      </div>
    </form>
  )
}
