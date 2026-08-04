import { BookOpen, FileText, Globe, Archive } from 'lucide-react'

type SourceType = 'livro' | 'documento' | 'site' | 'arquivo'

interface SourceBadgeProps {
  tipo: SourceType
  descricao: string
  url?: string
}

const icones: Record<SourceType, typeof BookOpen> = {
  livro: BookOpen,
  documento: FileText,
  site: Globe,
  arquivo: Archive,
}

export default function SourceBadge({ tipo, descricao, url }: SourceBadgeProps) {
  const Icone = icones[tipo]

  const conteudo = (
    <span className="fonte-historica">
      <Icone className="w-3.5 h-3.5" />
      <span className="font-medium">Fonte:</span>
      <span>{descricao}</span>
    </span>
  )

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="fonte-historica hover:bg-feb-200 transition-colors cursor-pointer"
      >
        <Icone className="w-3.5 h-3.5" />
        <span className="font-medium">Fonte:</span>
        <span>{descricao}</span>
      </a>
    )
  }

  return conteudo
}