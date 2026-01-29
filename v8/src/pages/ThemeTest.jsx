import React, { useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import PrimaryButton from '../components/industrial/PrimaryButton';
import StatsCard from '../components/industrial/StatsCard';
import ActiveManifestTable from '../components/industrial/ActiveManifestTable';
import HeroSplit from '../components/industrial/HeroSplit';

export default function ThemeTest() {
    const { setTheme } = useTheme();

    // Force industrial theme on mount
    useEffect(() => {
        setTheme('industrial');
    }, [setTheme]);

    const tableData = [
        { id: '8492-X', protocol: 'O-VANILLA', status: 'ACTIVE', load: '84%' },
        { id: '3921-A', protocol: 'K-NET', status: 'PENDING', load: '12%' },
        { id: '9942-B', protocol: 'J-STREAM', status: 'DORMANT', load: '0%' },
    ];

    const columns = [
        { header: 'ID_TAG', accessor: 'id' },
        { header: 'PROTOCOL', accessor: 'protocol' },
        {
            header: 'STATUS', render: (row) => (
                <span className={row.status === 'ACTIVE' ? 'text-industrial-success' : 'text-theme-text-muted'}>
                    {row.status}
                </span>
            )
        },
        { header: 'LOAD', accessor: 'load' },
    ];

    return (
        <div className="min-h-screen bg-theme-bg text-theme-text-primary p-12 space-y-12">
            <h1 className="font-industrial-heading text-5xl">Industrial Steel Theme Test</h1>

            <section className="space-y-4">
                <h2 className="font-mono text-xl text-industrial-steel">// LAYOUT.HERO_SPLIT</h2>
                <HeroSplit />
            </section>

            <section className="space-y-4">
                <h2 className="font-mono text-xl text-industrial-steel">// COMPONENTS.BUTTON</h2>
                <div className="flex gap-4">
                    <PrimaryButton onClick={() => console.log('Click')}>Initiate Sequence</PrimaryButton>
                    <PrimaryButton className="bg-theme-surface border border-theme-border hover:bg-theme-surface-hover hover:border-industrial-safety">Secondary Action</PrimaryButton>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="font-mono text-xl text-industrial-steel">// COMPONENTS.STATS_CARD</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatsCard title="SYS_LOAD" value="84%" subtext="OPTIMAL_RANGE" icon="memory" />
                    <StatsCard title="NET_THRUPUT" value="12.4 GB" subtext="SATURATED" icon="speed" />
                    <StatsCard title="ACTIVE_NODES" value="842" subtext="ONLINE" icon="hub" />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="font-mono text-xl text-industrial-steel">// COMPONENTS.MANIFEST_TABLE</h2>
                <ActiveManifestTable data={tableData} columns={columns} />
            </section>

            <section className="space-y-4">
                <h2 className="font-mono text-xl text-industrial-steel">// TYPOGRAPHY.CHECK</h2>
                <p className="font-industrial-heading text-4xl">The quick brown fox jumps over the lazy dog.</p>
                <p className="font-mono">The quick brown fox jumps over the lazy dog. 1234567890</p>
            </section>
        </div>
    );
}
