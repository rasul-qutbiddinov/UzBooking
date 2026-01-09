"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RestaurantForm } from "@/components/service-forms/restaurant-form"
import { BeautySalonForm } from "@/components/service-forms/beauty-salon-form"
import { GymForm } from "@/components/service-forms/gym-form"
import { TutoringForm } from "@/components/service-forms/tutoring-form"
import { HotelForm } from "@/components/service-forms/hotel-form"
import { CarServiceForm } from "@/components/service-forms/car-service-form"
import { PhotographyForm } from "@/components/service-forms/photography-form"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

const serviceCategories = [
  { value: "restaurant", label: "🍽️ Restaurant / Café", emoji: "🍽️" },
  { value: "beauty", label: "✂️ Beauty Salon / Barbershop", emoji: "✂️" },
  { value: "gym", label: "🏋️ Gym / Fitness Club", emoji: "🏋️" },
  { value: "tutoring", label: "🧑‍🏫 Courses / Tutoring", emoji: "🧑‍🏫" },
  { value: "hotel", label: "🏨 Hotels / Apartments", emoji: "🏨" },
  { value: "car", label: "🚗 Car Services", emoji: "🚗" },
  { value: "photography", label: "📸 Photography / Videography", emoji: "📸" },
]

export function AddServiceContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const { toast } = useToast()
  const router = useRouter()

  const handleFormSubmit = (serviceName: string) => {
    toast({
      title: "Service Created",
      description: `${serviceName} has been created successfully.`,
    })
    router.push("/services")
  }

  const renderForm = () => {
    switch (selectedCategory) {
      case "restaurant":
        return <RestaurantForm onSubmit={handleFormSubmit} />
      case "beauty":
        return <BeautySalonForm onSubmit={handleFormSubmit} />
      case "gym":
        return <GymForm onSubmit={handleFormSubmit} />
      case "tutoring":
        return <TutoringForm onSubmit={handleFormSubmit} />
      case "hotel":
        return <HotelForm onSubmit={handleFormSubmit} />
      case "car":
        return <CarServiceForm onSubmit={handleFormSubmit} />
      case "photography":
        return <PhotographyForm onSubmit={handleFormSubmit} />
      default:
        return null
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Add New Service</h1>
        <p className="text-muted-foreground">
          Choose a service category and fill in the details to start accepting bookings
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Service Category</CardTitle>
          <CardDescription>Select the type of service you want to add to your business</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="category">Choose Category</Label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select a service category" />
              </SelectTrigger>
              <SelectContent>
                {serviceCategories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {selectedCategory && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>{serviceCategories.find((cat) => cat.value === selectedCategory)?.emoji}</span>
              {serviceCategories
                .find((cat) => cat.value === selectedCategory)
                ?.label.split(" ")
                .slice(1)
                .join(" ")}{" "}
              Details
            </CardTitle>
            <CardDescription>Fill in the specific details for your {selectedCategory} service</CardDescription>
          </CardHeader>
          <CardContent>{renderForm()}</CardContent>
        </Card>
      )}
    </div>
  )
}
