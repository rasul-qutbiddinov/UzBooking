"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MessageSquare, Bot, Bell, Check, X, Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function TelegramSettingsContent() {
  const [botToken, setBotToken] = useState("")
  const [chatId, setChatId] = useState("")
  const [isConnected, setIsConnected] = useState(false)
  const [notifications, setNotifications] = useState({
    newBooking: true,
    cancelledBooking: true,
    completedBooking: false,
    dailyReport: true,
    weeklyReport: false,
  })
  const [customMessage, setCustomMessage] = useState(
    "Hello! Your booking has been confirmed. We look forward to seeing you!",
  )
  const { toast } = useToast()

  const handleConnect = () => {
    if (botToken && chatId) {
      setIsConnected(true)
      toast({
        title: "Telegram Connected",
        description: "Your Telegram bot has been successfully connected.",
      })
    } else {
      toast({
        title: "Missing Information",
        description: "Please provide both bot token and chat ID.",
        variant: "destructive",
      })
    }
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    toast({
      title: "Telegram Disconnected",
      description: "Your Telegram bot has been disconnected.",
    })
  }

  const handleTestMessage = () => {
    if (isConnected) {
      toast({
        title: "Test Message Sent",
        description: "A test message has been sent to your Telegram.",
      })
    } else {
      toast({
        title: "Not Connected",
        description: "Please connect your Telegram bot first.",
        variant: "destructive",
      })
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied",
      description: "Text copied to clipboard.",
    })
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Telegram Settings</h1>
        <p className="text-muted-foreground">Configure Telegram notifications for your bookings</p>
      </div>

      {/* Connection Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Connection Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge variant={isConnected ? "default" : "secondary"} className="flex items-center gap-1">
                {isConnected ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                {isConnected ? "Connected" : "Disconnected"}
              </Badge>
              {isConnected && (
                <span className="text-sm text-muted-foreground">Bot is active and ready to send notifications</span>
              )}
            </div>
            {isConnected && (
              <Button variant="outline" onClick={handleTestMessage}>
                Send Test Message
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Bot Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            Bot Configuration
          </CardTitle>
          <CardDescription>Set up your Telegram bot to receive booking notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bot-token">Bot Token</Label>
            <div className="flex gap-2">
              <Input
                id="bot-token"
                type="password"
                placeholder="Enter your bot token"
                value={botToken}
                onChange={(e) => setBotToken(e.target.value)}
                disabled={isConnected}
              />
              <Button variant="outline" size="icon" onClick={() => copyToClipboard(botToken)} disabled={!botToken}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">Get your bot token from @BotFather on Telegram</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="chat-id">Chat ID</Label>
            <div className="flex gap-2">
              <Input
                id="chat-id"
                placeholder="Enter your chat ID"
                value={chatId}
                onChange={(e) => setChatId(e.target.value)}
                disabled={isConnected}
              />
              <Button variant="outline" size="icon" onClick={() => copyToClipboard(chatId)} disabled={!chatId}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Send /start to your bot and get your chat ID from @userinfobot
            </p>
          </div>

          <div className="flex gap-2">
            {!isConnected ? (
              <Button onClick={handleConnect} disabled={!botToken || !chatId}>
                Connect Bot
              </Button>
            ) : (
              <Button variant="destructive" onClick={handleDisconnect}>
                Disconnect Bot
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notification Settings
          </CardTitle>
          <CardDescription>Choose which events should trigger Telegram notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>New Booking</Label>
                <p className="text-sm text-muted-foreground">Get notified when a new booking is made</p>
              </div>
              <Switch
                checked={notifications.newBooking}
                onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, newBooking: checked }))}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Cancelled Booking</Label>
                <p className="text-sm text-muted-foreground">Get notified when a booking is cancelled</p>
              </div>
              <Switch
                checked={notifications.cancelledBooking}
                onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, cancelledBooking: checked }))}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Completed Booking</Label>
                <p className="text-sm text-muted-foreground">Get notified when a booking is marked as completed</p>
              </div>
              <Switch
                checked={notifications.completedBooking}
                onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, completedBooking: checked }))}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Daily Report</Label>
                <p className="text-sm text-muted-foreground">Receive a daily summary of bookings at 9:00 AM</p>
              </div>
              <Switch
                checked={notifications.dailyReport}
                onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, dailyReport: checked }))}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Weekly Report</Label>
                <p className="text-sm text-muted-foreground">Receive a weekly summary every Monday at 9:00 AM</p>
              </div>
              <Switch
                checked={notifications.weeklyReport}
                onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, weeklyReport: checked }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Custom Messages */}
      <Card>
        <CardHeader>
          <CardTitle>Custom Message Templates</CardTitle>
          <CardDescription>Customize the messages sent to customers via Telegram</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="custom-message">Booking Confirmation Message</Label>
            <Textarea
              id="custom-message"
              placeholder="Enter your custom message template"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="min-h-[100px]"
            />
            <p className="text-sm text-muted-foreground">
              Available variables: {"{customer_name}"}, {"{service_name}"}, {"{date}"}, {"{time}"}
            </p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <Label className="text-sm font-medium">Preview:</Label>
            <p className="text-sm mt-1">
              {customMessage
                .replace("{customer_name}", "John Doe")
                .replace("{service_name}", "Hair Cut")
                .replace("{date}", "Jan 25, 2024")
                .replace("{time}", "10:00 AM")}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Setup Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Setup Instructions</CardTitle>
          <CardDescription>Follow these steps to set up your Telegram bot</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-medium">Step 1: Create a Bot</h4>
              <p className="text-sm text-muted-foreground">
                1. Open Telegram and search for @BotFather
                <br />
                2. Send /newbot command
                <br />
                3. Follow the instructions to create your bot
                <br />
                4. Copy the bot token provided
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Step 2: Get Your Chat ID</h4>
              <p className="text-sm text-muted-foreground">
                1. Start a conversation with your bot
                <br />
                2. Send /start to your bot
                <br />
                3. Search for @userinfobot and send /start
                <br />
                4. Copy your chat ID
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Step 3: Configure</h4>
              <p className="text-sm text-muted-foreground">
                1. Enter your bot token and chat ID above
                <br />
                2. Click "Connect Bot"
                <br />
                3. Configure your notification preferences
                <br />
                4. Test the connection with a test message
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Settings */}
      <div className="flex gap-4">
        <Button
          onClick={() =>
            toast({
              title: "Settings Saved",
              description: "Your Telegram settings have been saved successfully.",
            })
          }
        >
          Save Settings
        </Button>
        <Button variant="outline">Reset to Default</Button>
      </div>
    </div>
  )
}
