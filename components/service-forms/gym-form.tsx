"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Upload, MapPin, Clock, Plus, Dumbbell } from "lucide-react"

interface Trainer {
  id: string
  name: string
  specialty: string
  experience: string
}

interface Session {
  id: string
  name: string
  time: string
  duration: number
  maxParticipants: number
  trainerId: string
}

export function GymForm() {
  const [trainers, setTrainers] = useState<Trainer[]>([])
  const [sessions, setSessions] = useState<Session[]>([])

  const addTrainer = () => {
    const newTrainer: Trainer = {
      id: Date.now().toString(),
      name: "",
      specialty: "",
      experience: "",
    }
    setTrainers([...trainers, newTrainer])
  }

  const updateTrainer = (id: string, field: keyof Trainer, value: string) => {
    setTrainers(trainers.map((trainer) => (trainer.id === id ? { ...trainer, [field]: value } : trainer)))
  }

  const removeTrainer = (id: string) => {
    setTrainers(trainers.filter((t) => t.id !== id))
  }

  const addSession = () => {
    const newSession: Session = {
      id: Date.now().toString(),
      name: "",
      time: "",
      duration: 60,
      maxParticipants: 10,
      trainerId: "",
    }
    setSessions([...sessions, newSession])
  }

  const updateSession = (id: string, field: keyof Session, value: string | number) => {
    setSessions(sessions.map((session) => (session.id === id ? { ...session, [field]: value } : session)))
  }

  const removeSession = (id: string) => {
    setSessions(sessions.filter((s) => s.id !== id))
  }

  return (
    <form className="space-y-6">
      {/* Basic Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="gym-name">Gym Name</Label>
          <Input id="gym-name" placeholder="Enter gym name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="gym-type">Gym Type</Label>
          <Input id="gym-type" placeholder="Fitness Club, CrossFit, Yoga Studio" />
        </div>
      </div>

      {/* Trainers */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Dumbbell className="h-5 w-5" />
            Trainers
          </CardTitle>
          <CardDescription>Add your gym trainers and their specialties</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button type="button" onClick={addTrainer} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Trainer
          </Button>

          {trainers.map((trainer) => (
            <div key={trainer.id} className="grid gap-4 md:grid-cols-4 p-4 border rounded-lg">
              <div className="space-y-2">
                <Label>Trainer Name</Label>
                <Input
                  placeholder="Full name"
                  value={trainer.name}
                  onChange={(e) => updateTrainer(trainer.id, "name", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Specialty</Label>
                <Input
                  placeholder="Yoga, CrossFit, Personal Training"
                  value={trainer.specialty}
                  onChange={(e) => updateTrainer(trainer.id, "specialty", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Experience</Label>
                <Input
                  placeholder="5 years"
                  value={trainer.experience}
                  onChange={(e) => updateTrainer(trainer.id, "experience", e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <Button type="button" variant="ghost" size="sm" onClick={() => removeTrainer(trainer.id)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Session Times */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Session Schedule</CardTitle>
          <CardDescription>Define your gym sessions and class schedules</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button type="button" onClick={addSession} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Session
          </Button>

          {sessions.map((session) => (
            <div key={session.id} className="grid gap-4 md:grid-cols-5 p-4 border rounded-lg">
              <div className="space-y-2">
                <Label>Session Name</Label>
                <Input
                  placeholder="Morning Yoga, HIIT"
                  value={session.name}
                  onChange={(e) => updateSession(session.id, "name", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Time</Label>
                <Input
                  type="time"
                  value={session.time}
                  onChange={(e) => updateSession(session.id, "time", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Duration (min)</Label>
                <Input
                  type="number"
                  value={session.duration}
                  onChange={(e) => updateSession(session.id, "duration", Number.parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="space-y-2">
                <Label>Max Participants</Label>
                <Input
                  type="number"
                  value={session.maxParticipants}
                  onChange={(e) => updateSession(session.id, "maxParticipants", Number.parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="flex items-end">
                <Button type="button" variant="ghost" size="sm" onClick={() => removeSession(session.id)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Membership Plans */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Membership Plans</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="daily-price">Daily Pass (UZS)</Label>
              <Input id="daily-price" type="number" placeholder="50000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="monthly-price">Monthly (UZS)</Label>
              <Input id="monthly-price" type="number" placeholder="300000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="yearly-price">Yearly (UZS)</Label>
              <Input id="yearly-price" type="number" placeholder="3000000" />
            </div>
          </div>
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
              <Input id="opening-time" type="time" defaultValue="06:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="closing-time">Closing Time</Label>
              <Input id="closing-time" type="time" defaultValue="23:00" />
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
              <p className="text-sm text-muted-foreground mb-2">Upload gym photos</p>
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
          Create Gym Service
        </Button>
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
      </div>
    </form>
  )
}
