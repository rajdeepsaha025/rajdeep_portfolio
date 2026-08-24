import { Award, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

export interface CertificateProps {
  title: string
  subtitle?: string
  recipient?: string
  date?: string
  className?: string
  href?: string
}

export function Certificate({
  title,
  subtitle,
  recipient,
  date,
  className,
  href,
}: CertificateProps) {
  const Badge = () => (
    <svg
      className={cn("fill-[oklch(0.205_0_0)] -mt-12 h-18 w-full overflow-hidden")}
      width="24"
      height="24"
      viewBox="0 0 24 24"
    >
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  )
  const Comp = href ? "a" : "div"

  return (
    <Comp
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      className={cn(
        "relative z-0",
        "flex flex-col items-center justify-center rounded-xl border-2 border-dotted p-2",
        "overflow-hidden",
        href && "hover:border-[oklch(0.205_0_0)] hover:opacity-90 transition-all cursor-pointer group",
        className
      )}
    >
      <div className="bg-white text-black z-10 rounded-sm border border-[oklch(0.922_0_0)] p-6 px-8 text-center relative w-full h-full">
        {href && (
          <ExternalLink className="absolute top-2 right-2 h-4 w-4 text-[oklch(0.556_0_0)] opacity-40 group-hover:opacity-100 transition-opacity" />
        )}
        <Badge />
        <h1
          className={cn(
            "mt-4 grid text-3xl leading-7 font-bold tracking-tighter uppercase"
          )}
        >
          Certificate
          <span className="text-sm font-light tracking-tight">
            {" "}
            of {title}
          </span>
        </h1>

        <p className="text-[oklch(0.556_0_0)] mt-4 mb-1 text-xs">
          This is to certify that
        </p>
        <h1
          className={cn(
            "text-[oklch(0.205_0_0)] mb-2 border-b border-[oklch(0.922_0_0)] text-xl font-semibold tracking-tight"
          )}
        >
          {recipient}
        </h1>

        <p className="text-[oklch(0.556_0_0)] mb-1 text-xs">{subtitle}</p>
        <div className="mt-6 flex justify-center">
          <Award strokeWidth={1} className="h-4 w-4" />
        </div>
        <div className={cn("mt-2 text-xs")}>Completed on: {date}</div>
      </div>
    </Comp>
  )
}
