import type { Metadata } from "next";
import { Slider } from "./slider";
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

export default function Guide() {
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

<section>
<h2>You’re not broken</h2>
<p>What happened to you in that café is much older than the café.</p>
<p>For most of human history, people lived in small groups. You needed the others for food, for protection, for everything. Alone, you died. So being accepted wasn’t just a nice feeling. <strong>It kept you alive.</strong></p>
<a className={s.src} href="https://www.apa.org/monitor/2012/04/rejection" target="_blank" rel="noreferrer">Source: American Psychological Association</a>
<p>Now imagine walking up to the wrong woman back then. Everyone knows everyone. Everyone is watching. Maybe she’s taken, and he’s standing right there. One wrong move could cost you your place in the group. Maybe your life.</p>
<p>That’s one theory for why men freeze. The careful ones lived long enough to become your great great grandfathers. And they passed that fear on to you.</p>
<p>Rejection can even look like pain in the brain. Researchers scanned people while they were left out of a simple ball game on a screen. An area that also reacts to physical pain became more active.</p>
<a className={s.src} href="https://pubmed.ncbi.nlm.nih.gov/14551436/" target="_blank" rel="noreferrer">Source: Science, 2003</a>
<p>So when she walks in, an old alarm goes off. It has no idea you’re in a coffee shop. It acts like your life is on the line.</p>
<p>But what can really happen today? She says no. It’s awkward for ten seconds. You drink your coffee.</p>
<p><strong>You’re not weak. You have an old alarm in a new world.</strong></p>
<h3>How to use that pounding heart</h3>
<p>Your heart pounds before a rollercoaster too. There you call it excitement.</p>
<p>That’s more than a nice thought. In one set of studies, people had to sing or speak in front of others. Those who told themselves “I’m excited” did better than those who tried to calm down.</p>
<a className={s.src} href="https://pubmed.ncbi.nlm.nih.gov/24364682/" target="_blank" rel="noreferrer">Source: Journal of Experimental Psychology, 2014</a>
<p>So next time your heart pounds, don’t fight it. Tell yourself: <strong>“I’m excited.”</strong> Then go.</p>
<p>And no, it’s not about your height, your face or where your parents come from. I’m Sri Lankan. I grew up as a minority in Switzerland, and I was never the tallest guy in the room. I learned this the way you learn any skill. You can too.</p>
<p><strong>Skill beats looks.</strong></p>
</section>

<section>
<h2>The 3 second rule</h2>
<p>From the moment you see her, you have 3 seconds. Then you go and say hi.</p>
<p><strong>Don’t think.</strong> Don’t plan the perfect line. The longer you stand there, the more excuses your head will find.</p>
<div className={s.count} aria-label="3, 2, 1, go"><span>3</span><span>2</span><span>1</span><b>Go.</b></div>
<p>And make the goal tiny. You’re not going over for her number or a date. You’re going over to say hi. Once you’ve said it, you did what you came for. Anything after that is a bonus.</p>
<p>Still too big today? Say hi to three other people first. The barista, a guy at the gym, your neighbour. By the time you see her, you’re already warmed up.</p>
</section>

<section>
<h2>Three ways to start</h2>
<p>The first line only opens the door. It doesn’t have to be clever. Pick one of these and use it all week.</p>
<div className={s.card}><span className={s.tag}>Be direct</span><p className={s.say}>“Hey, I just saw you and had to come say hi. I’m Ramith.”</p><p className={s.small}>Good when she’s about to walk past. She knows right away why you’re there. Use your own name, obviously.</p></div>
<div className={s.card}><span className={s.tag}>Notice something</span><p className={s.say}>“That is a serious amount of coffee for one person.”</p><p className={s.small}>Good in a café, a shop or the gym. Just say what you see.</p></div>
<div className={s.card}><span className={s.tag}>Read her mood</span><p className={s.say}>“You look like you just got really good news.”</p><p className={s.small}>Good almost anywhere. Even if you’re wrong, she’ll want to correct you.</p></div>
</section>

<section>
<h2>What to say next</h2>
<p>This is where most conversations die. You ask where she’s from. Then what she does. Then how long she’s been doing it.</p>
<p>That’s a job interview.</p>
<p><strong>Before you ask another question, give her something.</strong> You can guess, share or tease.</p>
<p>Say she tells you: <strong>“I work in finance.”</strong></p>
<div className={s.card}>
<p><span className={`${s.tag} ${s.dull}`}>What most guys say</span><span className={s.dull}>“Oh cool, how long have you been doing that?”</span></p>
<p><span className={s.tag}>Guess</span><span className={s.say}>“So you’re the responsible one in your group of friends.”</span></p>
<p><span className={s.tag}>Share</span><span className={s.say}>“I’d last one week in an office. I need to move.”</span></p>
<p><span className={s.tag}>Tease</span><span className={s.say}>“Finance? Perfect. Coffee’s on you then.”</span></p>
</div>
<p>A question gives her work to do. These give her something to play with.</p>
<h3>Two more you’ll hear all the time</h3>
<p>She says: <strong>“I’m from Germany.”</strong></p>
<div className={s.card}>
<p><span className={`${s.tag} ${s.dull}`}>What most guys say</span><span className={s.dull}>“Oh nice, which part?”</span></p>
<p><span className={s.tag}>Guess</span><span className={s.say}>“Let me guess. You got here ten minutes early.”</span></p>
<p><span className={s.tag}>Share</span><span className={s.say}>“I’d move to Germany just for the bread.”</span></p>
<p><span className={s.tag}>Tease</span><span className={s.say}>“So if we ever meet up, I can’t be one minute late.”</span></p>
</div>
<p>She says: <strong>“I’m a nurse.”</strong></p>
<div className={s.card}>
<p><span className={`${s.tag} ${s.dull}`}>What most guys say</span><span className={s.dull}>“Oh wow, that must be hard.”</span></p>
<p><span className={s.tag}>Guess</span><span className={s.say}>“So you’re the one everybody calls when something hurts.”</span></p>
<p><span className={s.tag}>Share</span><span className={s.say}>“I could never do that. I look away when they take my blood.”</span></p>
<p><span className={s.tag}>Tease</span><span className={s.say}>“Good. If I faint from talking to you, I’m in safe hands.”</span></p>
</div>
<h3>When your mind goes blank</h3>
<p>Grab one word she just said. Say the first thing it reminds you of.</p>
<p>She says she just came back from Spain. You say: <strong>“Spain. The only place where dinner at eleven at night makes sense.”</strong> And you’re talking again.</p>
<p>You can practise this tonight. Put a bottle on the table and talk about it for one minute without stopping. You’ll feel stupid. Do it anyway. If you can talk to a bottle, you can talk to her. She at least answers.</p>
</section>

<section>
<h2>How to make it flirty</h2>
<p>If all you are is nice, she’ll think you’re nice. That’s how you end up as her friend.</p>
<p>So give her a real compliment, then add a little play.</p>
<div className={s.card}>
<p><span className={`${s.tag} ${s.dull}`}>What most guys say</span><span className={s.dull}>“You have a great smile.”</span></p>
<p><span className={s.tag}>Make it flirty</span><span className={s.say}>“You have a great smile. That’s going to be a problem for me.”</span></p>
</div>
<div className={s.card}>
<p><span className={`${s.tag} ${s.dull}`}>What most guys say</span><span className={s.dull}>“You’re funny.”</span></p>
<p><span className={s.tag}>Make it flirty</span><span className={s.say}>“Wait, you’re actually funny. I wasn’t ready for that.”</span></p>
</div>
<div className={s.card}>
<p><span className={`${s.tag} ${s.dull}`}>What most guys say</span><span className={s.dull}>“I like your style.”</span></p>
<p><span className={s.tag}>Make it flirty</span><span className={s.say}>“I like your style. The shoes, I’m still deciding.”</span></p>
</div>
<ul>
<li>Say it with a smile and hold eye contact one second longer than usual.</li>
<li>Then keep talking. Don’t stand there waiting to see if it worked.</li>
<li>Only tease things she chose, like her shoes. Never something she can’t change.</li>
</ul>
</section>

<section>
<h2>The same moment, done right</h2>
<div className={s.scene}>
<p>Another Tuesday. Same café. The door opens, and it’s her again.</p>
<p>Your heart starts pounding. Good. You know what that is now.</p>
<p>Three. Two. One. Your feet are already moving.</p>
<p className={s.line}>“Hey, I just saw you and had to come say hi.”</p>
<p className={s.note}>You’re direct. She knows why you’re there.</p>
<p>She looks up, a little surprised. Then she smiles. “Oh, hi. I’m Maya.”</p>
<p>The old you would ask what she does. Not today.</p>
<p className={s.line}>“Maya, you look way too happy for a Tuesday.”</p>
<p className={s.note}>You read her mood instead of starting an interview.</p>
<p>She laughs. “I got out of work early.”</p>
<p className={s.line}>“So everyone else is stuck in a meeting and you’re here eating cake.”</p>
<p className={s.note}>You tease her a little. Now it’s fun.</p>
<p>“Hey, I earned it! Finance is crazy right now.”</p>
<p className={s.line}>“I’d last one week in an office. I’d be out playing tennis by lunch.”</p>
<p className={s.note}>You share something, so she gets to know you.</p>
<p>She puts her phone down. “I’ve always wanted to learn tennis.”</p>
<p className={s.line}>“No way. You’re cute, but you’d beat me once and never let me forget it.”</p>
<p className={s.note}>A compliment with some play. Now it’s flirty.</p>
<p>She’s leaning in now. “I would one hundred percent beat you.”</p>
<p className={s.line}>“Okay, now we have to play. Let’s exchange numbers.”</p>
<p className={s.note}>The number has a reason. You already have a plan.</p>
<p>She holds out her hand for your phone.</p>
<p>A few minutes ago she was a stranger. You walk out of that café with your heart still pounding. This time, it feels good.</p>
</div>
<p>Will it always go like this? No. Some women are busy. Some aren’t interested. Then you smile, say “nice to meet you” and walk on.</p>
<p>You still did the thing you couldn’t do last week.</p>
</section>

<section>
<div className={s.sheet}>
<h2>Screenshot this</h2>
<ol>
<li>The 3 second rule. See her, go, say hi. Don’t think.</li>
<li>Heart pounding? Tell yourself “I’m excited.”</li>
<li>Be direct, notice something, or read her mood.</li>
<li>Before another question: guess, share or tease.</li>
<li>Mind blank? Grab a word she just said.</li>
<li>Real compliment, plus a little play.</li>
<li>Give the number a reason.</li>
</ol>
</div>
</section>

<section>
<h2>This is only a small part of it</h2>
<p>What you just read covers the first few minutes. Behind it is a full framework that I’ve spent years building.</p>
<p>Every time a conversation died, I took it apart. Where did I lose her? Why? I went back to the books and to my mentors, found the missing piece, and went out to test it again. What worked stayed. What didn’t, I fixed. Piece by piece, until everything fit together.</p>
<p>That’s how I got to <strong>five steps that take you from hello to a date:</strong></p>
<ol className={s.steps}>
<li><b>Open</b><span>You go over without freezing.</span></li>
<li><b>Hook</b><span>She stops being polite and gets curious about you.</span></li>
<li><b>Frame</b><span>She sees you as a man she could date, not as a friend.</span></li>
<li><b>Qualify</b><span>She starts showing you why she’s right for you.</span></li>
<li><b>Close</b><span>You get her number, and a plan to see her again.</span></li>
</ol>
<p>And every step goes much deeper than this guide. What to do when she tests you. Why she suddenly goes cold. How to lead, how to build tension, how to keep her interested. And the one thing that keeps holding <strong>you</strong> back, which is different for every guy.</p>
<p>At first you think about the steps. Then they become <strong>second nature</strong>. You see her, you go, and you know what to do.</p>
<p><strong>It took me years to put this together. It won’t take you years to learn it.</strong> I already know which pieces matter and which order they go in. So I can hand it to you in a fraction of the time it took me.</p>
<h3>How we get you there</h3>
<p>A guide can’t see you. One on one, I can. I take your exact problem, break it into small steps, and we work through them one at a time. I call it <strong>the Charisma Ladder</strong>.</p>
<div className={s.card}><span className={s.tag}>Go</span><p>Every week you get one challenge, built for exactly where you are.</p></div>
<div className={s.card}><span className={s.tag}>Break it down</span><p>We go through what happened. What worked, where you got stuck, and why.</p></div>
<div className={s.card}><span className={s.tag}>Level up</span><p>Your next challenge is one step higher. Until you don’t have to think about it anymore.</p></div>
<h3>What my clients text me</h3>
<Slider />
<p className={s.more}>And more.</p>
<h3>Want to know what’s holding you back?</h3>
<p>Book a call with me. We’ll look at where you get stuck and how I’d fix it. If we’re not a good fit, I’ll tell you honestly.</p>
<a className={s.btn} href="/?book">Book Your 1 : 1 Call</a>
<p className={s.small}>A few short questions first, then you pick a time.</p>
</section>
  </main>;
}
