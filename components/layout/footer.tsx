import { Container } from "@/components/shared/container"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Harold J. Unabia
        </p>
        <p className="text-sm text-muted-foreground">
          CSP · SO3
        </p>
      </Container>
    </footer>
  )
}