import { InputFieldDemo } from "@/components/demos/input-field-demo"
import { DataTableDemo } from "@/components/demos/data-table-demo"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">RC</span>
              </div>
              <span className="font-semibold text-foreground">React Components</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#components" className="text-muted-foreground hover:text-foreground transition-colors">
                Components
              </a>
              <a href="#examples" className="text-muted-foreground hover:text-foreground transition-colors">
                Examples
              </a>
              <Button size="sm" className="glow-effect">
                Get Started
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <section className="hero-pattern grid-pattern relative overflow-hidden">
        <div className="container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8 fade-in">
            <div className="space-y-4">
              <Badge variant="secondary" className="mb-4">
                Built with React & TypeScript
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight">
                The React Component
                <span className="text-primary block">Library for the Web</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Professional-grade InputField and DataTable components built with React, TypeScript, and TailwindCSS.
                <span className="text-foreground font-medium"> Ready for production.</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="text-lg px-8 py-6 glow-effect">
                Explore Components
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
                View Documentation
              </Button>
            </div>

            <div className="pt-8">
              <p className="text-sm text-muted-foreground mb-4">Trusted by developers worldwide</p>
              <div className="flex justify-center items-center gap-8 opacity-60">
                <div className="text-xs font-mono">React 18+</div>
                <div className="text-xs font-mono">TypeScript</div>
                <div className="text-xs font-mono">TailwindCSS</div>
                <div className="text-xs font-mono">Accessible</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto space-y-24">
          <section className="text-center space-y-12 slide-up">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">What's in the Library?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need to build modern, accessible user interfaces with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card border border-border rounded-xl p-6 hover:bg-accent/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary text-xl">⚡</span>
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">Fast & Lightweight</h3>
                <p className="text-sm text-muted-foreground">Optimized for performance with minimal bundle size</p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6 hover:bg-accent/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary text-xl">♿</span>
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">Fully Accessible</h3>
                <p className="text-sm text-muted-foreground">WCAG compliant with keyboard navigation support</p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6 hover:bg-accent/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary text-xl">🎨</span>
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">Highly Customizable</h3>
                <p className="text-sm text-muted-foreground">Multiple variants, sizes, and theming options</p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6 hover:bg-accent/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary text-xl">📱</span>
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">Mobile First</h3>
                <p className="text-sm text-muted-foreground">Responsive design that works on all devices</p>
              </div>
            </div>
          </section>

          <section id="components" className="space-y-16">
            <div className="bg-card border border-border rounded-2xl p-8 lg:p-12 slide-up">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <span className="text-primary text-xl">📝</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-card-foreground">InputField Component</h2>
                  <p className="text-muted-foreground mt-2">
                    Flexible input component with validation, multiple variants, and accessibility features
                  </p>
                </div>
              </div>
              <InputFieldDemo />
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 lg:p-12 slide-up">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <span className="text-primary text-xl">📊</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-card-foreground">DataTable Component</h2>
                  <p className="text-muted-foreground mt-2">
                    Powerful data table with sorting, selection, custom rendering, and loading states
                  </p>
                </div>
              </div>
              <DataTableDemo />
            </div>
          </section>

          <section className="text-center space-y-8 py-16 slide-up">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Ready to get started?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Install the components in your project and start building amazing user interfaces today.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 max-w-2xl mx-auto">
              <div className="bg-muted rounded-lg p-4 font-mono text-sm text-left">
                <span className="text-muted-foreground">$</span> npm install @your-org/react-components
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="glow-effect">
                View on GitHub
              </Button>
              <Button size="lg" variant="outline">
                Read Documentation
              </Button>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-border/50 bg-card/50">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">RC</span>
                  </div>
                  <span className="font-semibold text-foreground">React Components</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Professional React components built with TypeScript and TailwindCSS.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Components</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      InputField
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      DataTable
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Form Validation
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Resources</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Examples
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Support</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Issues
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Discussions
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Contributing
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border/50 mt-12 pt-8 text-center">
              <p className="text-sm text-muted-foreground">
                © 2024 React Components. Built with ❤️ using React, TypeScript, and TailwindCSS.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
