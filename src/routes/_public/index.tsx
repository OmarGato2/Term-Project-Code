
import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_public/")({ component: Landing });

function Landing() {
  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-3xl space-y-10">
        <div className="text-center space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Stay organized
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Assignment Tracker
          </h1>

          <p className="mx-auto max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            Keep track of all your assignment deadlines in one place, so
            nothing slips through the cracks.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <h2 className="mb-6 text-xl font-semibold text-neutral-900 dark:text-white">
            Everything you need to stay on track
          </h2>

          <ul className="grid gap-5 sm:grid-cols-2">
            <li className="flex items-start gap-3">
              <span className="text-xl">✓</span>
              <span className="text-neutral-700 dark:text-neutral-300">
                Add assignments with due dates
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-xl">📅</span>
              <span className="text-neutral-700 dark:text-neutral-300">
                See what's due next at a glance
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-xl">✏️</span>
              <span className="text-neutral-700 dark:text-neutral-300">
                Edit assignment details whenever needed
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-xl">🎯</span>
              <span className="text-neutral-700 dark:text-neutral-300">
                Stay ahead of every deadline
              </span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/register"
            className="w-full rounded-lg bg-blue-600 px-8 py-3 text-center font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="w-full rounded-lg border border-neutral-300 px-8 py-3 text-center font-semibold text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800 sm:w-auto"
          >
            Log In
          </Link>
        </div>

        <p className="text-center text-sm text-neutral-500">
          Organize your work. Manage your time. Meet your deadlines.
        </p>
      </div>
    </main>
  );
}