import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Register",
  description: "Open a Felt Need desk and write the first two lines.",
};

export default function RegisterPage() {
  return (
    <div className="wrap" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Register"
        title="Open a desk"
        lede="A new account is a member. You can write your own notes. An admin assigns any other role."
      />
      <RegisterForm />
      <p>
        Already have a desk? <Link href="/login">Sign in</Link>
      </p>
    </div>
  );
}
