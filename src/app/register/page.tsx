"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { Hospital, Loader2, User, Stethoscope } from "lucide-react"

export default function RegisterPage() {
  const [role, setRole] = useState("PATIENT")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // In a real app, this would call /api/register
    setTimeout(() => {
      toast.success("Registration successful! Please login.")
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="container relative min-h-[calc(100vh-4rem)] flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-1 lg:px-0 py-10">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[450px]">
        <Card className="glass-card border-none shadow-2xl overflow-hidden">
          <div className="h-2 medical-gradient" />
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                <Hospital size={32} />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">Create an account</CardTitle>
            <CardDescription>
              Join our community and manage your appointments
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <Tabs defaultValue="PATIENT" onValueChange={setRole} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="PATIENT" className="flex items-center gap-2">
                  <User size={16} /> Patient
                </TabsTrigger>
                <TabsTrigger value="DOCTOR" className="flex items-center gap-2">
                  <Stethoscope size={16} /> Doctor
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" required disabled={isLoading} className="bg-white/50 dark:bg-slate-900/50" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" required disabled={isLoading} className="bg-white/50 dark:bg-slate-900/50" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" required disabled={isLoading} className="bg-white/50 dark:bg-slate-900/50" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required disabled={isLoading} className="bg-white/50 dark:bg-slate-900/50" />
              </div>

              {role === "DOCTOR" && (
                <div className="grid gap-2 animate-in fade-in duration-500">
                  <Label htmlFor="specialty">Specialty</Label>
                  <Input id="specialty" placeholder="e.g. Cardiology" required disabled={isLoading} className="bg-white/50 dark:bg-slate-900/50" />
                </div>
              )}

              <Button type="submit" className="w-full medical-gradient h-11 mt-2" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Register as {role === "PATIENT" ? "Patient" : "Doctor"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-sm text-center text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </div>
            <p className="px-8 text-center text-xs text-muted-foreground">
              By clicking register, you agree to our{" "}
              <Link href="/terms" className="underline underline-offset-4 hover:text-primary">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline underline-offset-4 hover:text-primary">
                Privacy Policy
              </Link>.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
