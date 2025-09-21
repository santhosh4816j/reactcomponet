"use client"

import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { InputField } from "@/components/input-field"
import jest from "jest" // Importing jest to fix the undeclared variable error

describe("InputField", () => {
  it("renders with basic props", () => {
    render(<InputField label="Test Label" placeholder="Test placeholder" helperText="Test helper text" />)

    expect(screen.getByLabelText("Test Label")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Test placeholder")).toBeInTheDocument()
    expect(screen.getByText("Test helper text")).toBeInTheDocument()
  })

  it("handles controlled input correctly", async () => {
    const user = userEvent.setup()
    const handleChange = jest.fn()

    render(<InputField label="Controlled Input" value="initial" onChange={handleChange} />)

    const input = screen.getByLabelText("Controlled Input")
    expect(input).toHaveValue("initial")

    await user.clear(input)
    await user.type(input, "new value")

    expect(handleChange).toHaveBeenCalled()
  })

  it("shows error state correctly", () => {
    render(<InputField label="Error Input" invalid errorMessage="This field is required" />)

    const input = screen.getByLabelText("Error Input")
    expect(input).toHaveAttribute("aria-invalid", "true")
    expect(screen.getByText("This field is required")).toBeInTheDocument()
  })

  it("handles disabled state", () => {
    render(<InputField label="Disabled Input" disabled />)

    const input = screen.getByLabelText("Disabled Input")
    expect(input).toBeDisabled()
  })

  it("shows loading state", () => {
    render(<InputField label="Loading Input" loading />)

    expect(screen.getByRole("button", { name: /loading/i })).toBeInTheDocument()
  })

  it("handles password toggle", async () => {
    const user = userEvent.setup()

    render(<InputField label="Password" type="password" value="secret123" />)

    const input = screen.getByLabelText("Password")
    const toggleButton = screen.getByRole("button", { name: /show password/i })

    expect(input).toHaveAttribute("type", "password")

    await user.click(toggleButton)

    expect(input).toHaveAttribute("type", "text")
    expect(screen.getByRole("button", { name: /hide password/i })).toBeInTheDocument()
  })

  it("handles clear button", async () => {
    const user = userEvent.setup()
    const handleChange = jest.fn()

    render(<InputField label="Clearable Input" value="some text" onChange={handleChange} clearable />)

    const clearButton = screen.getByRole("button", { name: /clear input/i })
    await user.click(clearButton)

    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({ value: "" }),
      }),
    )
  })

  it("applies correct variant classes", () => {
    const { rerender } = render(<InputField label="Test" variant="filled" />)

    let input = screen.getByLabelText("Test")
    expect(input).toHaveClass("bg-muted")

    rerender(<InputField label="Test" variant="outlined" />)
    input = screen.getByLabelText("Test")
    expect(input).toHaveClass("border-input")

    rerender(<InputField label="Test" variant="ghost" />)
    input = screen.getByLabelText("Test")
    expect(input).toHaveClass("bg-transparent")
  })

  it("applies correct size classes", () => {
    const { rerender } = render(<InputField label="Test" size="sm" />)

    let input = screen.getByLabelText("Test")
    expect(input).toHaveClass("h-8")

    rerender(<InputField label="Test" size="md" />)
    input = screen.getByLabelText("Test")
    expect(input).toHaveClass("h-10")

    rerender(<InputField label="Test" size="lg" />)
    input = screen.getByLabelText("Test")
    expect(input).toHaveClass("h-12")
  })
})
