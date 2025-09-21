"use client"

import type React from "react"

import { useState } from "react"
import { InputField } from "@/components/input-field"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function InputFieldDemo() {
  const [basicValue, setBasicValue] = useState("")
  const [passwordValue, setPasswordValue] = useState("")
  const [emailValue, setEmailValue] = useState("")
  const [loadingValue, setLoadingValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLoadingDemo = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoadingValue(e.target.value)
    setIsLoading(true)
    // Simulate loading
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <div className="space-y-8">
      {/* Basic Examples */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Variants</CardTitle>
          <CardDescription>Different visual styles for the input field</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField
              label="Outlined (Default)"
              placeholder="Enter text..."
              variant="outlined"
              value={basicValue}
              onChange={(e) => setBasicValue(e.target.value)}
            />
            <InputField
              label="Filled"
              placeholder="Enter text..."
              variant="filled"
              value={basicValue}
              onChange={(e) => setBasicValue(e.target.value)}
            />
            <InputField
              label="Ghost"
              placeholder="Enter text..."
              variant="ghost"
              value={basicValue}
              onChange={(e) => setBasicValue(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Sizes */}
      <Card>
        <CardHeader>
          <CardTitle>Sizes</CardTitle>
          <CardDescription>Small, medium, and large input sizes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <InputField
            label="Small"
            placeholder="Small input..."
            size="sm"
            value={basicValue}
            onChange={(e) => setBasicValue(e.target.value)}
          />
          <InputField
            label="Medium (Default)"
            placeholder="Medium input..."
            size="md"
            value={basicValue}
            onChange={(e) => setBasicValue(e.target.value)}
          />
          <InputField
            label="Large"
            placeholder="Large input..."
            size="lg"
            value={basicValue}
            onChange={(e) => setBasicValue(e.target.value)}
          />
        </CardContent>
      </Card>

      {/* States */}
      <Card>
        <CardHeader>
          <CardTitle>States</CardTitle>
          <CardDescription>Different input states and validation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <InputField
            label="Normal"
            placeholder="Normal state..."
            helperText="This is helper text"
            value={basicValue}
            onChange={(e) => setBasicValue(e.target.value)}
          />
          <InputField
            label="Error State"
            placeholder="Invalid input..."
            invalid
            errorMessage="This field is required"
            value=""
          />
          <InputField label="Disabled" placeholder="Disabled input..." disabled value="Disabled value" />
          <InputField
            label="Loading"
            placeholder="Loading state..."
            loading={isLoading}
            value={loadingValue}
            onChange={handleLoadingDemo}
            helperText="Type something to see loading state"
          />
        </CardContent>
      </Card>

      {/* Special Types */}
      <Card>
        <CardHeader>
          <CardTitle>Special Input Types</CardTitle>
          <CardDescription>Password, email, and inputs with additional features</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <InputField
            label="Password"
            type="password"
            placeholder="Enter password..."
            value={passwordValue}
            onChange={(e) => setPasswordValue(e.target.value)}
            helperText="Click the eye icon to toggle visibility"
          />
          <InputField
            label="Email with Clear Button"
            type="email"
            placeholder="Enter email..."
            clearable
            value={emailValue}
            onChange={(e) => setEmailValue(e.target.value)}
            helperText="Clear button appears when there's text"
          />
          <InputField
            label="Clearable Text Input"
            placeholder="Type something..."
            clearable
            value={basicValue}
            onChange={(e) => setBasicValue(e.target.value)}
          />
        </CardContent>
      </Card>

      {/* Form Example */}
      <Card>
        <CardHeader>
          <CardTitle>Form Example</CardTitle>
          <CardDescription>A complete form using InputField components</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="First Name" placeholder="John" required />
              <InputField label="Last Name" placeholder="Doe" required />
            </div>
            <InputField label="Email Address" type="email" placeholder="john.doe@example.com" clearable required />
            <InputField
              label="Password"
              type="password"
              placeholder="Enter a secure password"
              helperText="Password must be at least 8 characters"
              required
            />
            <InputField label="Company (Optional)" placeholder="Acme Inc." variant="filled" />
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
