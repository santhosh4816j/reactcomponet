import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { DataTable, type Column } from "@/components/data-table"
import jest from "jest" // Import jest to fix the undeclared variable error

interface TestData {
  id: number
  name: string
  email: string
  age: number
}

const testData: TestData[] = [
  { id: 1, name: "John Doe", email: "john@example.com", age: 30 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", age: 25 },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", age: 35 },
]

const testColumns: Column<TestData>[] = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sortable: true,
  },
  {
    key: "email",
    title: "Email",
    dataIndex: "email",
    sortable: true,
  },
  {
    key: "age",
    title: "Age",
    dataIndex: "age",
    sortable: true,
  },
]

describe("DataTable", () => {
  it("renders table with data", () => {
    render(<DataTable data={testData} columns={testColumns} />)

    expect(screen.getByText("John Doe")).toBeInTheDocument()
    expect(screen.getByText("jane@example.com")).toBeInTheDocument()
    expect(screen.getByText("35")).toBeInTheDocument()
  })

  it("renders column headers", () => {
    render(<DataTable data={testData} columns={testColumns} />)

    expect(screen.getByText("Name")).toBeInTheDocument()
    expect(screen.getByText("Email")).toBeInTheDocument()
    expect(screen.getByText("Age")).toBeInTheDocument()
  })

  it("handles sorting", async () => {
    const user = userEvent.setup()

    render(<DataTable data={testData} columns={testColumns} />)

    const nameHeader = screen.getByText("Name")
    await user.click(nameHeader)

    // After sorting by name ascending, Bob should be first
    const rows = screen.getAllByRole("row")
    expect(rows[1]).toHaveTextContent("Bob Johnson")
  })

  it("handles row selection", async () => {
    const user = userEvent.setup()
    const handleRowSelect = jest.fn()

    render(<DataTable data={testData} columns={testColumns} selectable onRowSelect={handleRowSelect} />)

    const checkboxes = screen.getAllByRole("checkbox")
    const firstRowCheckbox = checkboxes[1] // Skip header checkbox

    await user.click(firstRowCheckbox)

    expect(handleRowSelect).toHaveBeenCalledWith([testData[0]])
  })

  it("handles select all", async () => {
    const user = userEvent.setup()
    const handleRowSelect = jest.fn()

    render(<DataTable data={testData} columns={testColumns} selectable onRowSelect={handleRowSelect} />)

    const selectAllCheckbox = screen.getAllByRole("checkbox")[0]
    await user.click(selectAllCheckbox)

    expect(handleRowSelect).toHaveBeenCalledWith(testData)
  })

  it("shows loading state", () => {
    render(<DataTable data={testData} columns={testColumns} loading />)

    expect(screen.getByText("Loading...")).toBeInTheDocument()
  })

  it("shows empty state", () => {
    render(<DataTable data={[]} columns={testColumns} emptyMessage="No data found" />)

    expect(screen.getByText("No data found")).toBeInTheDocument()
  })

  it("renders custom cell content", () => {
    const columnsWithRender: Column<TestData>[] = [
      {
        key: "name",
        title: "Name",
        dataIndex: "name",
        render: (value) => <strong>{value}</strong>,
      },
    ]

    render(<DataTable data={testData} columns={columnsWithRender} />)

    const strongElement = screen.getByText("John Doe")
    expect(strongElement.tagName).toBe("STRONG")
  })

  it("handles sorting direction changes", async () => {
    const user = userEvent.setup()

    render(<DataTable data={testData} columns={testColumns} />)

    const ageHeader = screen.getByText("Age")

    // First click - ascending
    await user.click(ageHeader)
    let rows = screen.getAllByRole("row")
    expect(rows[1]).toHaveTextContent("25") // Jane (youngest)

    // Second click - descending
    await user.click(ageHeader)
    rows = screen.getAllByRole("row")
    expect(rows[1]).toHaveTextContent("35") // Bob (oldest)

    // Third click - no sorting
    await user.click(ageHeader)
    rows = screen.getAllByRole("row")
    expect(rows[1]).toHaveTextContent("30") // Back to original order (John)
  })

  it("applies correct accessibility attributes", () => {
    render(<DataTable data={testData} columns={testColumns} selectable />)

    const checkboxes = screen.getAllByRole("checkbox")
    expect(checkboxes[0]).toHaveAttribute("aria-label", "Select all rows")
    expect(checkboxes[1]).toHaveAttribute("aria-label", "Select row 1")
  })
})
