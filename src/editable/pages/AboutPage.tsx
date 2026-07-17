import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function AboutPage() {
  return (
    <EditableSiteShell>
      <main className="px-4 py-20 sm:px-6 sm:py-28">
        <section className="mx-auto grid max-w-[var(--editable-container)] gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <article>
            <p className="editable-label text-[var(--slot4-accent)]">{pagesContent.about.badge}</p>
            <h1 className="editable-display mt-6 text-6xl font-light leading-[.9] tracking-[-.07em] sm:text-8xl">About {SITE_CONFIG.name}</h1>
            <p className="mt-8 max-w-2xl text-lg font-light leading-8 text-[var(--slot4-muted-text)]">{pagesContent.about.description}</p>
            <div className="mt-8 space-y-4 text-sm leading-8 text-[var(--slot4-muted-text)]">
              {pagesContent.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>
          <aside className="border-t border-[var(--editable-border)] lg:border-l lg:border-t-0 lg:pl-10">
            {pagesContent.about.values.map((value) => (
              <div key={value.title} className="border-b border-[var(--editable-border)] py-7">
                <h2 className="editable-display text-3xl font-light tracking-[-.05em]">{value.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{value.description}</p>
              </div>
            ))}
          </aside>
        </section>
      </main>
    </EditableSiteShell>
  )
}
