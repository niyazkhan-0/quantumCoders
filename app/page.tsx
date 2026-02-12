import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import FeatureCard from "@/components/featurecard/Featurecard";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center text-center px-6 py-20">
        <h2 className="text-4xl md:text-5xl font-bold max-w-3xl leading-tight">
          Scalable Crowdsourced Multi-Language Speech & Text Data Platform
        </h2>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl">
          Contribute real-life communication data, validate peer submissions,
          and build high-quality multilingual datasets for AI systems.
        </p>

        <div className="mt-8 flex gap-4 items-center">

          {/* When User is NOT Logged In */}
          <SignedOut>
            <Link
              href="/sign-up"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition"
            >
              Start Contributing
            </Link>

            <Link
              href="/sign-in"
              className="border border-gray-300 px-6 py-3 rounded-lg text-lg hover:bg-gray-100 transition"
            >
              Login
            </Link>
          </SignedOut>

          {/* When User IS Logged In */}
          <SignedIn>
            <Link
              href="/contribute"
              className="bg-gray-800 text-white border border-gray-300 
             px-6 py-3 rounded-lg text-lg 
             hover:bg-white hover:text-black 
             transition hover:cursor-pointer"
            >
              Contribute Data
            </Link>

            <Link
              href="/review"
              className="bg-gray-800 text-white border border-gray-300 
             px-6 py-3 rounded-lg text-lg 
             hover:bg-white hover:text-black 
             transition hover:cursor-pointer"
            >
              Review Submissions
            </Link>

            <Link
              href="/my-contributions"
              className="bg-gray-800 text-white border border-gray-300 
             px-6 py-3 rounded-lg text-lg 
             hover:bg-white hover:text-black 
             transition hover:cursor-pointer"
            >
              My Contributions
            </Link>
    


          </SignedIn>


        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-100 py-16 px-8">
        <h3 className="text-3xl font-bold text-center mb-12 text-black">
          Platform Features
        </h3>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            title="Sentence Collection"
            description="Submit multilingual sentences representing real-world communication."
          />
          <FeatureCard
            title="Translation"
            description="Contribute accurate translations across languages."
          />
          <FeatureCard
            title="Sentiment & Emotion Annotation"
            description="Label emotional tone for AI training."
          />
          <FeatureCard
            title="POS / NER Tagging"
            description="Perform structured linguistic annotation."
          />
          <FeatureCard
            title="Speech-to-Text Collection"
            description="Upload spoken language samples with transcripts."
          />
          <FeatureCard
            title="Peer Review"
            description="Validate and improve dataset quality collaboratively."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-center py-6 text-sm text-gray-500">
        © 2026 LinguaCollect • Crowdsourced AI Data Platform
      </footer>
    </main>
  );
}
