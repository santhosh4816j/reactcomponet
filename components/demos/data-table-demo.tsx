"use client"

import { useState } from "react"
import { DataTable, type Column } from "@/components/data-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// Sample data types
interface User {
  id: number
  name: string
  email: string
  role: string
  status: "active" | "inactive" | "pending"
  joinDate: string
  lastLogin: string
}

interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  rating: number
}

// Sample data
const sampleUsers: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Admin",
    status: "active",
    joinDate: "2023-01-15",
    lastLogin: "2024-01-20",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "Editor",
    status: "active",
    joinDate: "2023-03-22",
    lastLogin: "2024-01-19",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    role: "Viewer",
    status: "inactive",
    joinDate: "2023-06-10",
    lastLogin: "2024-01-10",
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice.brown@example.com",
    role: "Editor",
    status: "pending",
    joinDate: "2024-01-01",
    lastLogin: "Never",
  },
  {
    id: 5,
    name: "Charlie Wilson",
    email: "charlie.wilson@example.com",
    role: "Admin",
    status: "active",
    joinDate: "2022-11-30",
    lastLogin: "2024-01-21",
  },
]

const sampleProducts: Product[] = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 99.99, stock: 45, rating: 4.5 },
  { id: 2, name: "Coffee Mug", category: "Home & Garden", price: 12.99, stock: 120, rating: 4.2 },
  { id: 3, name: "Laptop Stand", category: "Electronics", price: 49.99, stock: 23, rating: 4.7 },
  { id: 4, name: "Desk Lamp", category: "Home & Garden", price: 34.99, stock: 67, rating: 4.1 },
  { id: 5, name: "Bluetooth Speaker", category: "Electronics", price: 79.99, stock: 12, rating: 4.6 },
]

export function DataTableDemo() {
  const [selectedUsers, setSelectedUsers] = useState<User[]>([])
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // User table columns
  const userColumns: Column<User>[] = [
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
      key: "role",
      title: "Role",
      dataIndex: "role",
      sortable: true,
      render: (value) => (
        <Badge variant={value === "Admin" ? "default" : value === "Editor" ? "secondary" : "outline"}>{value}</Badge>
      ),
    },
    {
      key: "status",
      title: "Status",
      dataIndex: "status",
      sortable: true,
      render: (value) => (
        <Badge variant={value === "active" ? "default" : value === "pending" ? "secondary" : "destructive"}>
          {value}
        </Badge>
      ),
    },
    {
      key: "joinDate",
      title: "Join Date",
      dataIndex: "joinDate",
      sortable: true,
    },
    {
      key: "lastLogin",
      title: "Last Login",
      dataIndex: "lastLogin",
      sortable: true,
    },
  ]

  // Product table columns
  const productColumns: Column<Product>[] = [
    {
      key: "name",
      title: "Product Name",
      dataIndex: "name",
      sortable: true,
    },
    {
      key: "category",
      title: "Category",
      dataIndex: "category",
      sortable: true,
      render: (value) => <Badge variant="outline">{value}</Badge>,
    },
    {
      key: "price",
      title: "Price",
      dataIndex: "price",
      sortable: true,
      render: (value) => `$${value.toFixed(2)}`,
    },
    {
      key: "stock",
      title: "Stock",
      dataIndex: "stock",
      sortable: true,
      render: (value) => <span className={value < 20 ? "text-destructive font-medium" : ""}>{value}</span>,
    },
    {
      key: "rating",
      title: "Rating",
      dataIndex: "rating",
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-1">
          <span>{value}</span>
          <span className="text-yellow-500">★</span>
        </div>
      ),
    },
  ]

  const handleLoadingDemo = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 3000)
  }

  return (
    <div className="space-y-8">
      {/* Basic Table */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Data Table</CardTitle>
          <CardDescription>A simple table with sorting functionality</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable data={sampleProducts} columns={productColumns} />
        </CardContent>
      </Card>

      {/* Selectable Table */}
      <Card>
        <CardHeader>
          <CardTitle>Selectable Table</CardTitle>
          <CardDescription>Table with row selection and custom rendering</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {selectedUsers.length > 0 && (
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm font-medium">
                Selected {selectedUsers.length} user{selectedUsers.length !== 1 ? "s" : ""}:
              </p>
              <p className="text-sm text-muted-foreground">{selectedUsers.map((user) => user.name).join(", ")}</p>
            </div>
          )}
          <DataTable data={sampleUsers} columns={userColumns} selectable onRowSelect={setSelectedUsers} />
        </CardContent>
      </Card>

      {/* Loading and Empty States */}
      <Card>
        <CardHeader>
          <CardTitle>Loading and Empty States</CardTitle>
          <CardDescription>Demonstration of loading and empty table states</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button onClick={handleLoadingDemo} disabled={isLoading}>
              {isLoading ? "Loading..." : "Simulate Loading"}
            </Button>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium mb-2">Loading State:</h4>
              <DataTable data={sampleProducts} columns={productColumns} loading={isLoading} />
            </div>

            <div>
              <h4 className="text-sm font-medium mb-2">Empty State:</h4>
              <DataTable
                data={[]}
                columns={productColumns}
                emptyMessage="No products found. Try adding some products first."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Example */}
      <Card>
        <CardHeader>
          <CardTitle>Advanced Example</CardTitle>
          <CardDescription>Complex table with selection, custom rendering, and actions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {selectedProducts.length > 0 && (
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="text-sm font-medium">
                  {selectedProducts.length} product{selectedProducts.length !== 1 ? "s" : ""} selected
                </p>
                <p className="text-sm text-muted-foreground">
                  Total value: ${selectedProducts.reduce((sum, product) => sum + product.price, 0).toFixed(2)}
                </p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  Export Selected
                </Button>
                <Button size="sm" variant="destructive">
                  Delete Selected
                </Button>
              </div>
            </div>
          )}
          <DataTable data={sampleProducts} columns={productColumns} selectable onRowSelect={setSelectedProducts} />
        </CardContent>
      </Card>
    </div>
  )
}
