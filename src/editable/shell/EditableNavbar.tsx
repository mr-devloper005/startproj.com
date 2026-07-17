'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, Search, X, PlusCircle } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open,setOpen]=useState(false)
  const { session,logout }=useEditableLocalAuthSession()
  const staticLinks=[{label:'About',href:'/about'},{label:'Contact',href:'/contact'}]
  return <header className="sticky top-0 z-50 border-b border-[var(--editable-border)] bg-[var(--editable-nav-bg)]/95 text-[var(--editable-nav-text)] backdrop-blur-md">
    <nav className="mx-auto flex min-h-[76px] w-full max-w-[var(--editable-container)] items-center justify-between gap-5 px-4 sm:px-6">
      <Link href="/" className="editable-display text-xl font-medium tracking-[-.06em] sm:text-2xl">{SITE_CONFIG.name}</Link>
      <div className="hidden items-center gap-8 md:flex">{staticLinks.map(link=><Link key={link.href} href={link.href} className="editable-label text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-page-text)]">{link.label}</Link>)}</div>
      <div className="flex items-center gap-2 sm:gap-3">
        <Link href="/search" aria-label="Search" className="p-2 text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-accent)]"><Search className="h-5 w-5" /></Link>
        {session ? <><Link href="/create" className="hidden items-center gap-2 rounded-[8px] bg-[var(--editable-cta-bg)] px-4 py-2 text-[.68rem] font-medium uppercase tracking-[.14em] text-[var(--editable-cta-text)] sm:inline-flex"><PlusCircle className="h-3.5 w-3.5"/>Submit</Link><button onClick={logout} className="hidden editable-label text-[var(--slot4-muted-text)] hover:text-white sm:block">Logout</button></> : <><Link href="/login" className="hidden editable-label text-[var(--slot4-muted-text)] hover:text-white sm:block">Sign in</Link><Link href="/signup" className="hidden rounded-[8px] bg-[var(--editable-cta-bg)] px-4 py-2 text-[.68rem] font-medium uppercase tracking-[.14em] text-[var(--editable-cta-text)] sm:inline-flex">Get started</Link></>}
        <button onClick={()=>setOpen(v=>!v)} className="p-2 md:hidden" aria-label="Toggle menu">{open?<X className="h-5 w-5"/>:<Menu className="h-5 w-5"/>}</button>
      </div>
    </nav>
    {open?<div className="border-t border-[var(--editable-border)] px-5 py-5 md:hidden"><div className="grid gap-1">{staticLinks.map(link=><Link onClick={()=>setOpen(false)} key={link.href} href={link.href} className="editable-label py-3 text-[var(--slot4-muted-text)]">{link.label}</Link>)}{session?<><Link onClick={()=>setOpen(false)} href="/create" className="editable-label py-3">Submit</Link><button onClick={logout} className="py-3 text-left editable-label">Logout</button></>:<><Link onClick={()=>setOpen(false)} href="/login" className="editable-label py-3">Sign in</Link><Link onClick={()=>setOpen(false)} href="/signup" className="editable-label py-3">Get started</Link></>}</div></div>:null}
  </header>
}
