import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Lock } from "./lock";
import { Rest } from "./rest";
import s from "./guide.module.css";

const title = "From Hi to Her Number | Don Ramith";
const description = "How to go over, what to say, and what to say after that. A free guide by Ramith.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guide" },
  robots: { index: false },
  openGraph: { type: "article", url: "/guide", siteName: "Don Ramith", title, description, images: [{ url: "/hero-don-beach-walk.webp", alt: "Ramith on the beach" }] },
};

export default async function Guide() {
  const open = (await cookies()).has("guide");
  return <main className={s.guide}>
<header>
<a className={s.brand} href="/">DON <i>RAMITH</i></a>
<p className={s.name}>Free guide: From Hi to Her Number</p>
<h1>You see her. <em>Now what?</em></h1>
<p className={s.sub}>How to go over, what to say, and what to say after that.</p>
<p className={s.meta}>By Ramith. A 9 minute read.</p>
</header>

<section>
<h2>You know this moment</h2>
<p>It’s Tuesday afternoon. You’re waiting for your coffee, half looking at your phone. Then the door opens, and she walks in.</p>
<p>You look up. You look away. You look up again.</p>
<p>Your heart starts pounding. Your hands get warm. Your mouth goes dry.</p>
<p><strong>Go. Just say something.</strong></p>
<p>Then the other voice shows up.</p>
<div className={s.thoughts}><p>She looks busy.</p><p>She probably has a boyfriend.</p><p>I’m not her type.</p><p>What would I even say?</p></div>
<p>So you decide to wait until she’s ordered. Then until she’s sitting down. Then she picks up her cup and walks right past you, so close you can smell her perfume. The door closes behind her.</p>
<p>All you had to say was hi.</p>
<p>You tell yourself it doesn’t matter. But she’s on your mind the whole way home. And again when you’re lying in bed.</p>
<p>That same morning, you led a meeting and made big decisions without blinking. But one hello felt impossible.</p>
<p><strong>I know that feeling.</strong> When I started, I wrote lines on a piece of paper and walked around the city for hours. I didn’t talk to a single woman. That went on for about three months.</p>
<p>This is the guide I needed back then.</p>
</section>

{open ? <Rest /> : <Lock />}
  </main>;
}
