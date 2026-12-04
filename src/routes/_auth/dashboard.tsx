
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";

import { Spinner, buttonClass } from "#/components/spinner";
import {
  createAssignment,
  deleteAssignment,
  editAssignment,
  getAssignments,
} from "#/lib/assignments";

export const Route = createFileRoute("/_auth/dashboard")({
  loader: async ({ context }) => {
    const assignments = await getAssignments();
    return { user: context.user, assignments };
  },
  component: Dashboard,
});

const inputClass =
  "block w-full border border-neutral-300 dark:border-neutral-700 px-3 py-2 bg-transparent";

function toLocalDateTime(value: Date | string) {
  const date = new Date(value);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function Dashboard() {
  const { user, assignments } = Route.useLoaderData();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [originalTitle, setOriginalTitle] = useState("");
  const [originalDueDate, setOriginalDueDate] = useState("");
  const [pending, setPending] = useState(false);

  const isDirty =
    title !== originalTitle || dueDate !== originalDueDate;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim() || !dueDate || pending) return;

    if (editingId !== null && !isDirty) return;

    setPending(true);

    try {
      if (editingId !== null) {
        await editAssignment({
          data: {
            id: editingId,
            title: title.trim(),
            dueDate,
          },
        });
      } else {
        await createAssignment({
          data: {
            title: title.trim(),
            dueDate,
          },
        });
      }

      resetForm();
      await router.invalidate();
    } catch (error) {
      console.error("Could not save assignment:", error);
      alert("Could not save the assignment. Please try again.");
    } finally {
      setPending(false);
    }
  }

  function startEditing(assignment: (typeof assignments)[number]) {
    const formattedDate = toLocalDateTime(assignment.dueDate);

    setEditingId(assignment.id);
    setTitle(assignment.title);
    setDueDate(formattedDate);
    setOriginalTitle(assignment.title);
    setOriginalDueDate(formattedDate);
  }

  function resetForm() {
    setTitle("");
    setDueDate("");
    setEditingId(null);
    setOriginalTitle("");
    setOriginalDueDate("");
  }

  async function onDelete(id: number) {
    if (pending) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this assignment?",
    );

    if (!confirmed) return;

    setPending(true);

    try {
      await deleteAssignment({ data: { id } });

      if (editingId === id) {
        resetForm();
      }

      await router.invalidate();
    } catch (error) {
      console.error("Could not delete assignment:", error);
      alert("Could not delete the assignment. Please try again.");
    } finally {
      setPending(false);
    }
  }

  function isDueSoon(value: Date | string) {
    const due = new Date(value).getTime();
    const now = Date.now();
    const next24Hours = now + 24 * 60 * 60 * 1000;

    return due >= now && due <= next24Hours;
  }

  return (
    <div className="p-8 max-w-md space-y-6">
      <h1 className="text-4xl font-bold">Welcome, {user.name}</h1>

      <form onSubmit={onSubmit} className="space-y-3">
        <h2 className="text-2xl font-semibold">
          {editingId !== null ? "Edit assignment" : "New assignment"}
        </h2>

        <input
          className={inputClass}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          className={inputClass}
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={
            pending ||
            !title.trim() ||
            !dueDate ||
            (editingId !== null && !isDirty)
          }
          className={buttonClass}
        >
          {pending && <Spinner />}
          {editingId !== null ? "Update Assignment" : "Add assignment"}
        </button>

        {editingId !== null && (
          <button
            type="button"
            onClick={resetForm}
            disabled={pending}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </form>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">Your assignments</h2>

        {assignments.length === 0 ? (
          <p>No assignments yet.</p>
        ) : (
          <ul className="space-y-2">
            {assignments.map((a) => (
              <li
                key={a.id}
                className="border-b border-neutral-200 dark:border-neutral-800 py-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="font-medium">{a.title}</span>
                    <p
                      className={
                        isDueSoon(a.dueDate)
                          ? "text-red-600 font-semibold"
                          : ""
                      }
                    >
                      Due: {new Date(a.dueDate).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      title="Edit assignment"
                      aria-label={`Edit ${a.title}`}
                      disabled={pending}
                      onClick={() => startEditing(a)}
                    >
                      <AiOutlineEdit size={22} />
                    </button>

                    <button
                      type="button"
                      title="Delete assignment"
                      aria-label={`Delete ${a.title}`}
                      disabled={pending}
                      onClick={() => onDelete(a.id)}
                    >
                      <AiOutlineDelete size={22} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
