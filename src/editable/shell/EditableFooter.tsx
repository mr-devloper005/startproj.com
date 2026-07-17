'use client'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter(){
 const {session,logout}=useEditableLocalAuthSession(); const year=new Date().getFullYear(); const places=SITE_CONFIG.tasks.find(t=>t.key==='listing'); const library=SITE_CONFIG.tasks.find(t=>t.key==='pdf')
 return <footer className="border-t border-[var(--editable-border)] bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
  <div className="mx-auto max-w-[var(--editable-container)] px-4 sm:px-6"><div className="flex flex-col justify-between gap-6 border-b border-[var(--editable-border)] py-14 md:flex-row md:items-end"><div><Link href="/" className="editable-display text-4xl font-light tracking-[-.06em]">{SITE_CONFIG.name}</Link><p className="mt-4 max-w-md text-sm font-light leading-6 text-[var(--slot4-muted-text)]">A clear way to find trusted places and keep the references that make decisions easier.</p></div><Link href="/contact" className="inline-flex items-center gap-2 editable-label text-[var(--slot4-accent)]">Start a conversation <ArrowUpRight className="h-4 w-4"/></Link></div>
  <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3"><FooterColumn title="Discovery" links={[["Places",places?.route||'/listing'],["Reference Library",library?.route||'/pdf']]} /><FooterColumn title="Resources" links={[["Search",'/search'],["About",'/about'],["Contact",'/contact']]} /><div><FooterColumn title="Account" links={session?[["Submit",'/create']]:[["Sign in",'/login'],["Get started",'/signup']]} />{session?<button onClick={logout} className="mt-6 editable-label text-[var(--slot4-muted-text)] hover:text-white">Logout</button>:null}</div></div>
  <div className="border-t border-[var(--editable-border)] py-5 text-[.65rem] uppercase tracking-[.13em] text-[var(--slot4-soft-muted-text)]">© {year} {SITE_CONFIG.name}. All rights reserved.</div></div>
 </footer>
}
function FooterColumn({title,links}:{title:string;links:string[][]}){return <div><p className="editable-label text-[var(--slot4-muted-text)]">{title}</p><div className="mt-4 grid gap-3">{links.map(([label,href])=><Link key={href} href={href} className="text-sm font-light text-[var(--slot4-page-text)] transition hover:text-[var(--slot4-accent)]">{label}</Link>)}</div></div>}
