# React Component Library

A modern React component library built with TypeScript, TailwindCSS, and Next.js. This project includes two main components: `InputField` and `DataTable`, designed for scalability and accessibility.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd react-component-library
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) to view the demo.

## 📦 Components

### InputField

A flexible input component with validation states, multiple variants, and accessibility features.

#### Features

- **Variants**: `filled`, `outlined`, `ghost`
- **Sizes**: `sm`, `md`, `lg`
- **States**: disabled, invalid, loading
- **Types**: text, password, email, number
- **Additional**: clear button, password toggle, helper text, error messages
- **Accessibility**: ARIA labels, proper focus management

#### Basic Usage

\`\`\`tsx
import { InputField } from "@/components/input-field"

function MyForm() {
  const [value, setValue] = useState("")

  return (
    <InputField
      label="Email Address"
      type="email"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Enter your email"
      helperText="We'll never share your email"
    />
  )
}
\`\`\`

#### Props

\`\`\`tsx
interface InputFieldProps {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  invalid?: boolean
  variant?: "filled" | "outlined" | "ghost"
  size?: "sm" | "md" | "lg"
  type?: "text" | "password" | "email" | "number"
  clearable?: boolean
  loading?: boolean
  className?: string
}
\`\`\`

### DataTable

A feature-rich data table component with sorting, selection, and custom rendering capabilities.

#### Features

- **Sorting**: Click column headers to sort data
- **Selection**: Single or multiple row selection
- **States**: loading, empty state
- **Custom Rendering**: Custom cell renderers
- **Responsive**: Horizontal scroll on smaller screens
- **Accessibility**: Proper ARIA labels and keyboard navigation

#### Basic Usage

\`\`\`tsx
import { DataTable, type Column } from "@/components/data-table"

interface User {
  id: number
  name: string
  email: string
  role: string
}

const columns: Column<User>[] = [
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
    render: (value) => <Badge>{value}</Badge>,
  },
]

function UserTable() {
  const [users, setUsers] = useState<User[]>([])
  
  return (
    <DataTable
      data={users}
      columns={columns}
      selectable
      onRowSelect={(selectedRows) => console.log(selectedRows)}
    />
  )
}
\`\`\`

#### Props

\`\`\`tsx
interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  selectable?: boolean
  onRowSelect?: (selectedRows: T[]) => void
  className?: string
  emptyMessage?: string
}

interface Column<T> {
  key: string
  title: string
  dataIndex: keyof T
  sortable?: boolean
  render?: (value: any, record: T, index: number) => React.ReactNode
}
\`\`\`

## 🎨 Styling

This project uses TailwindCSS with a custom design system. The components follow these design principles:

- **Consistent spacing**: Uses Tailwind's spacing scale
- **Semantic colors**: Uses design tokens for theming
- **Responsive design**: Mobile-first approach
- **Dark mode support**: Automatic theme switching

### Design Tokens

The components use semantic design tokens defined in `globals.css`:

- `--background`, `--foreground`: Main background and text colors
- `--primary`, `--secondary`: Brand colors
- `--muted`, `--accent`: Supporting colors
- `--destructive`: Error states
- `--border`, `--input`: UI element colors

## 🧪 Testing

Basic tests are included for both components. Run tests with:

\`\`\`bash
npm test
# or
yarn test
\`\`\`

### Test Coverage

- **InputField**: Props validation, state changes, accessibility
- **DataTable**: Sorting, selection, rendering, empty states

## 📱 Responsive Design

Both components are fully responsive:

- **InputField**: Maintains consistent sizing across breakpoints
- **DataTable**: Horizontal scroll on mobile, stacked layout options

## ♿ Accessibility

Components follow WCAG 2.1 guidelines:

- **Keyboard navigation**: Full keyboard support
- **Screen readers**: Proper ARIA labels and descriptions
- **Focus management**: Visible focus indicators
- **Color contrast**: Meets AA standards

## 🔧 Development

### Project Structure

\`\`\`
├── components/
│   ├── input-field.tsx       # InputField component
│   ├── data-table.tsx        # DataTable component
│   ├── demos/                # Demo components
│   └── ui/                   # shadcn/ui components
├── app/
│   ├── page.tsx              # Main demo page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
└── __tests__/                # Test files
\`\`\`

### Adding New Features

1. Create feature branch: `git checkout -b feature/new-feature`
2. Implement changes with tests
3. Update documentation
4. Submit pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Update documentation
6. Submit a pull request

## 📞 Support

For questions or issues, please open a GitHub issue or contact the development team.
