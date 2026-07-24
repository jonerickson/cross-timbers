import { journal } from '@/content/barn'
import { photo } from '@/lib/photos'
import Image from 'next/image'
import { Entry } from '../Entry'
import { Reveal } from '../Reveal'

export function Journal() {
  return (
    <Entry
      id="journal"
      draw="09"
      eyebrow="Notes from the barn"
      title={<>Written most weeks</>}
      lede={
        <p>
          Usually on Sunday, usually about something that went wrong. No
          newsletter, no sign-up form.
        </p>
      }
    >
      <ul className="grid gap-9 md:grid-cols-3 md:gap-8">
        {journal.map((post, i) => (
          <Reveal as="li" key={post.title} delay={i * 90}>
            <a href="#journal" className="group block">
              <figure className="overflow-hidden">
                <Image
                  src={photo(post.photo)}
                  alt={post.alt}
                  placeholder="blur"
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="h-52 w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </figure>
              <p className="label mt-4 flex items-center gap-3 text-canary">
                {post.kicker}
                <span className="h-px w-5 bg-canary/40" />
                <span className="text-manila/40">{post.date}</span>
              </p>
              <h3 className="display mt-3 text-[1.4rem] leading-tight transition-colors group-hover:text-canary">
                {post.title}
              </h3>
              <p className="mt-2.5 text-[1rem] leading-relaxed text-manila/70">
                {post.excerpt}
              </p>
            </a>
          </Reveal>
        ))}
      </ul>
    </Entry>
  )
}
