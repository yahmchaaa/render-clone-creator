import { createFileRoute, Link } from '@tanstack/react-router';
import { TabShell } from '@/components/neoviv/chrome';
import { InfusionHistory } from '@/components/neoviv/MemberDashboard';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';
import { EDUCATIONAL_DISCLAIMER } from '@/lib/education';

export const Route = createFileRoute('/my-tracker')({
 head: () => ({meta:[{title:'My Tracker: neoviv'},{name:'description',content:'Optional personal infusion history, alongside the free neoviv educational guide.'},{property:'og:title',content:'My Tracker: neoviv'},{property:'og:description',content:'Your optional infusion history.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),
 component: MyTracker,
});
function MyTracker() {
 const {user,loading} = useAuth();
 return <TabShell eyebrow="Optional"><div className="space-y-6"><header className="space-y-2 py-3"><h1 className="font-display text-3xl font-bold text-ink">My Tracker</h1><p className="text-sm text-ink-soft">Your personal infusion history.</p></header>{loading ? <p className="text-sm text-ink-faint">Loading account…</p> : user ? <InfusionHistory/> : <div className="space-y-3"><p className="text-sm text-ink-soft">Sign in to keep your history across devices.</p><Button asChild><Link to="/auth" search={{next:'/my-tracker'}}>Sign in</Link></Button></div>}<p className="text-xs leading-relaxed text-ink-faint">{EDUCATIONAL_DISCLAIMER}</p></div></TabShell>;
}