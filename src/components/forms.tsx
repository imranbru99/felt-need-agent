"use client";

import { useActionState } from "react";
import { changePassword, updateProfile } from "@/server/account-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import { saveNote } from "@/server/note-actions";
import { todayKey } from "@/lib/format";
import type { FormState, PersonOption } from "@/lib/types";

const initial: FormState = { error: "" };

function Alert({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="note-bad" role="alert">
      {error}
    </p>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Opening…" : "Open a desk"}
      </button>
    </form>
  );
}

export function ContactForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label>
        Subject
        <input name="subject" required minLength={4} maxLength={140} />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={12} maxLength={4000} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send to the desk"}
      </button>
    </form>
  );
}

export function NoteForm({
  note,
  people,
  canChooseOwner,
  defaultDay,
  defaultOwner,
  returnTo,
}: {
  note?: {
    id: string;
    writtenOn: string;
    felt: string;
    need: string;
    userId: string;
  };
  people: PersonOption[];
  canChooseOwner: boolean;
  defaultDay?: string;
  defaultOwner?: string;
  returnTo: string;
}) {
  const [state, action, pending] = useActionState(saveNote, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {note ? <input type="hidden" name="id" value={note.id} /> : null}
      <input type="hidden" name="returnTo" value={returnTo} />
      {canChooseOwner ? (
        <label>
          Person
          <select name="ownerId" defaultValue={note?.userId || defaultOwner || ""}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} ({person.email})
              </option>
            ))}
          </select>
        </label>
      ) : (
        <input type="hidden" name="ownerId" value={note?.userId || defaultOwner || ""} />
      )}
      <label>
        Day
        <input type="date" name="writtenOn" required defaultValue={note?.writtenOn || defaultDay || todayKey()} />
      </label>
      <div className="two-fields">
        <label>
          I felt
          <textarea name="felt" maxLength={600} defaultValue={note?.felt || ""} placeholder="Rose column. Your words only." />
        </label>
        <label>
          I need
          <textarea name="need" maxLength={600} defaultValue={note?.need || ""} placeholder="Slate column. Your words only." />
        </label>
      </div>
      <p className="muted">Leave a line blank if it is still open. Spaces alone count as empty. The desk will not write a line for you.</p>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save note"}
      </button>
    </form>
  );
}

export function ProfileForm({ name, phone, address }: { name: string; phone: string; address: string }) {
  const [state, action, pending] = useActionState(updateProfile, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required minLength={2} />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={phone} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={address} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Current password
        <input name="current" type="password" autoComplete="current-password" required />
      </label>
      <label>
        New password
        <input name="next" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn btn-slate" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}

export function UserForm({
  user,
  roles,
  allowRole,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnNote: boolean;
  };
  roles: { id: string; name: string }[];
  allowRole: boolean;
}) {
  const [state, action, pending] = useActionState(saveUser, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" defaultValue={user?.name || ""} required minLength={2} />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={user?.email || ""} required />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user?.phone || ""} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={user?.address || ""} />
      </label>
      {allowRole ? (
        <label>
          Role
          <select name="roleId" defaultValue={user?.roleId || roles.find((role) => role.name === "USER")?.id || ""}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p className="muted">Staff cannot edit roles. A new account stays USER. An existing role stays as it is.</p>
      )}
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={user ? user.active : true} />
        Active
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnNote" defaultChecked={user ? user.notifyOnNote : true} />
        Notice when both lines are filled
      </label>
      <label>
        {user ? "Replacement password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} maxLength={72} required={!user} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save account"}
      </button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title || ""} required minLength={4} />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug || ""} />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} required minLength={12} />
      </label>
      <label>
        Body
        <textarea name="content" defaultValue={post?.content || ""} required minLength={40} style={{ minHeight: "16rem" }} />
      </label>
      <label>
        Author
        <input name="authorName" defaultValue={post?.authorName || ""} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post ? post.published : false} />
        Published
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
