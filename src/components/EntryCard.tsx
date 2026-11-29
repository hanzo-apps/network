import { Link } from 'react-router'
import Card from '@/components/ui/card'
import { textLink } from '@/components/ui/button'
import Reveal from '@/components/ui/reveal'
import Tag from '@/components/ui/tag'
import { isInternal, type Item } from '@/lib/entry'
import { Label } from '@/components/ui/section'

/** One card of a list on /governance or /research: a status, a name, what it says of itself, a sentence and one link. */
export default function EntryCard({ item, index, still = false }: { item: Item; index: number; still?: boolean }) {
  const link = `${textLink} mt-auto pt-4 break-all`
  const card = (
    <Card className="flex h-full flex-col items-start p-6">
      <Tag is={item.tag} />
      <h3 className="mt-4 text-xl font-semibold">{item.name}</h3>
      {item.meta && <Label className="mt-2">{item.meta}</Label>}
      <p className="mt-2 text-muted-foreground">{item.text}</p>
      {isInternal(item.href) ? <Link to={item.href} className={link}>{item.host}</Link> : <a href={item.href} className={link}>{item.host}</a>}
    </Card>
  )
  // The first section of a page does not animate in, so its headings paint in the first frame.
  return <li>{still ? <div className="h-full">{card}</div> : <Reveal index={index % 3} className="h-full">{card}</Reveal>}</li>
}
