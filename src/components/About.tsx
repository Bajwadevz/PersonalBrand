export default function About() {
    return (
        <section className="py-32 flex flex-col items-start w-full">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-8">About Bajwa Dev</h2>
            <div className="space-y-4 text-lg leading-relaxed text-gray-600 max-w-[720px]">
                <p>
                    I&apos;m Shahzaib (Bajwa Dev), a computer science graduate and SaaS operator building toward AI-first engineering.
                </p>
                <p>
                    My focus is systems: how software is structured, deployed, monetised, and scaled.
                </p>
                <p>
                    I write about cloud architecture, backend engineering, AI workflows, and the intersection of technical execution and commercial awareness.
                </p>
                <p className="font-medium text-[var(--color-heading)]">
                    Good software lets a small team do the work of a bigger one.
                </p>
            </div>
        </section>
    );
}
