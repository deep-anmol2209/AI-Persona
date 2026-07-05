import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { PersonaCard } from "@/components/persona/persona-card";
import { ROUTES } from "@/constants/route";
import dbConnect from "@/lib/db";
import { Persona } from "@/models/Persona";
import { PERSONAS } from "@/constants/persona";

export default async function Home() {
  let personasList = [];
  try {
    await dbConnect();
    const count = await Persona.countDocuments();

    if (count === 0) {
      const seedData = PERSONAS.map((p) => ({
        _id: p.id,
        name: p.name,
        tagline: p.tagline,
        description: p.description,
        avatar: p.avatarUrl,
        accentColor: p.accentColor,
        category: p.category,
        isDefault: p.isDefault || false,
        examples: p.examples.map((ex) => ({
          user: ex.user,
          assistant: ex.assistant,
          title: ex.title,
          context: ex.context,
          tags: ex.tags,
        })),
      }));
      await Persona.insertMany(seedData);
    }
    const docs = await Persona.find({});
    personasList = docs.map((doc) => ({
      id: doc._id.toString(),
      name: doc.name,
      tagline: doc.tagline,
      description: doc.description,
      avatarUrl: doc.avatarUrl,
      accentColor: doc.accentColor,
      category: doc.category,
      isDefault: doc.isDefault,
      examples: doc.examples,
    }));
  } catch (error) {
    console.error("Failed to load personas from MongoDB, falling back to static constants:", error);
    personasList = PERSONAS;
  }
  return (
    <PageWrapper>
      <Navbar />
      <main className="min-h-[calc(100vh-4rem)] bg-[var(--color-bg)] text-[var(--color-text-primary)]">
        <section className="border-b border-[var(--color-border)]/60 bg-[var(--color-surface)]/30 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:py-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-1 text-sm text-[var(--color-text-secondary)]">
                <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
                AI personas for every kind of work
              </div>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                Build faster with a team of focused AI collaborators.
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-8 text-[var(--color-text-secondary)]">
                Switch between Atlas for planning, Muse for writing, Cipher for engineering, and more — all in one polished experience.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="#personas">
                    Explore personas
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={ROUTES.chat}>Start Chatting</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 shadow-sm max-w-sm">
              <p className="text-sm font-medium text-[var(--color-text-muted)]">Featured experience</p>
              <p className="mt-3 text-xl font-semibold">Plan, write, and reason without changing context.</p>
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                Pick a persona, ask a question, and keep momentum going across ideas, code, and writing tasks.
              </p>
            </div>
          </div>
        </section>

        <section id="personas" className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                Personas
              </p>
              <h2 className="mt-2 text-3xl font-semibold">Choose the right assistant for the job.</h2>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {personasList.map((persona) => (
              <Link href={`${ROUTES.chat}?p=${persona.id}`} key={persona.id?.toString()} className="block transition-transform hover:-translate-y-0.5">
                <PersonaCard persona={persona} />
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </PageWrapper>
  );
}

