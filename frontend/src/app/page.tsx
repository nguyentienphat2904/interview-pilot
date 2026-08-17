"use client";

import Link from "next/link";

import {
  BrainCircuit,
  FileText,
  MessageSquareCheck,
  Sparkles,
} from "lucide-react";

import {
  ThemeToggle,
} from "@/components/theme/theme-toggle";

import {
  Button,
} from "@/components/ui/button";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background"> <div className="fixed right-5 top-5 z-50"> <ThemeToggle /> </div>

      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-20">
        <div className="max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-2 text-sm shadow-sm backdrop-blur">
            <Sparkles className="size-4 text-primary" />
            AI-Powered Mock Interviews
          </div>

          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Prepare smarter.
            <br />
            Interview better.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Upload your CV, add a job description, and practice personalized interview questions powered by AI.
          </p>

          <Button
            nativeButton={false}
            render={
              <Link href="/analysis">
                Start Mock Interview
              </Link>
            }
            size="lg"
            className="mt-8"
          />
        </div>

        <div className="mt-20 grid w-full gap-5 md:grid-cols-3">
          <FeatureCard
            icon={<FileText />}
            title="Analyze"
            description="Extract skills and experience from your CV."
          />

          <FeatureCard
            icon={<BrainCircuit />}
            title="Personalize"
            description="Generate questions based on your CV and target role."
          />

          <FeatureCard
            icon={<MessageSquareCheck />}
            title="Improve"
            description="Receive structured feedback and actionable recommendations."
          />
        </div>
      </section>
    </main>

  );
}

interface FeatureCardProps {
  icon: React.ReactNode;

  title: string;

  description: string;
}

function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <Card className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>

        <h2 className="font-semibold" >
          {title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </CardContent >
    </Card >
  );
}
