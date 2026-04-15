"use client";

import Link from "next/link";
import { FadeInSection } from "@/components/shared/FadeInSection";
import {
  EmailIcon,
  GithubIcon,
  LinkedInIcon,
  WigtnIcon,
} from "@/components/shared/Icons";

export function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <div className="px-6 lg:px-12">
        <FadeInSection>
          <div className="rounded-md bg-nf-card p-12 text-center">
            <h2 className="mb-1 text-sm font-semibold text-zinc-500">04</h2>
            <h2 className="mb-4 text-3xl font-bold text-white">연락하기</h2>
            <p className="mx-auto mb-8 max-w-md text-sm text-zinc-400">
              새로운 기회나 협업에 관심이 있으시다면 편하게 연락주세요.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="mailto:gus007dn@naver.com"
                className="flex items-center gap-2 rounded bg-nf-red px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-nf-red-hover"
              >
                <EmailIcon className="h-4 w-4" />
                gus007dn@naver.com
              </Link>
              <Link
                href="https://github.com/starz-woo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded bg-zinc-700/50 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-700"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </Link>
              <Link
                href="https://www.linkedin.com/in/%ED%98%84%EC%9A%B0-%EC%A1%B0-8a6800393/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded bg-zinc-700/50 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-700"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </Link>
              <Link
                href="https://wigtn.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded bg-zinc-700/50 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-700"
              >
                <WigtnIcon className="h-4 w-4" />
                WIGTN
              </Link>
            </div>
          </div>
        </FadeInSection>

        <footer className="mt-12 text-center">
          <p className="text-xs text-zinc-600">
            &copy; 2025 Hyunwoo Cho. Built with Next.js & Tailwind CSS
          </p>
        </footer>
      </div>
    </section>
  );
}
