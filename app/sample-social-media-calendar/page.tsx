import Link from "next/link";

import { SchemaJsonLd } from "@/components/schema-json-ld";
import { buildArticleSchemaData } from "@/lib/schema";
import { PageShell } from "@/components/page-shell";
import { buildPageMetadata } from "@/lib/metadata";

const path = "/sample-social-media-calendar";
const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Sample social media calendar", path }];
const article = {
  title: "Sample Facebook & Instagram Content Calendar for Small Business",
  description: "See a four-week content calendar for a neighborhood bakery, with Facebook and Instagram captions, a Reel shot list and replies your team can adapt.",
  path
};
const published = "2026-12-01";
export const metadata = buildPageMetadata({ ...article, type: "article", publishedTime: published, modifiedTime: published });
const schema = buildArticleSchemaData({ path, headline: article.title, description: article.description, datePublished: published, dateModified: published, breadcrumbs });

const weeks = [
  {
    title: "Show how to place an order",
    asset: "Photograph a finished cake. Use a plain background and keep names and receipts out of the frame.",
    facebook: "Planning a birthday cake? Send us your date, guest count and favorite flavors through our cake inquiry form. Our baker will check the calendar.",
    instagram: "Save this for your next birthday order. Have your date, guest count and flavor ideas ready? Tap the cake inquiry link in our profile.",
    check: "Add the form link to the Facebook post. On Instagram, open the profile link on a phone and check that it reaches the same form."
  },
  {
    title: "Help a customer choose a size",
    asset: "Photograph two display cakes beside the same cake server, then take a close-up of a slice. Let the baker verify any serving estimates.",
    facebook: "Choosing between two cake sizes? Tell us how many guests you expect and whether you’re serving another dessert. We’ll talk through portions when we review your order.",
    instagram: "Swipe to see the slice. For a size recommendation, include your guest count when you send your inquiry.",
    check: "Give the person handling messages an approved reply about portions. Route date and price questions to the person who can confirm the order."
  },
  {
    title: "Turn one decorating detail into a Reel",
    asset: "Film the finished edge, the baker piping one shell and the row taking shape. Open on the finished detail, cut to the technique and end on the full cake. Add readable captions.",
    facebook: "Here’s how the shell border on our display cake comes together. Like this finish? Mention it in the design notes on your cake inquiry.",
    instagram: "A steady squeeze, a pause, then a pull. Save this shell border for your cake design notes.",
    check: "Watch the edit with sound off. Make sure the technique is clear and the bakery can offer the finish shown."
  },
  {
    title: "Make the first pickup easy",
    asset: "Take a photo of the actual pickup entrance from the pavement. Check whether a first-time visitor could recognize the door.",
    facebook: "Picking up a cake this weekend? Check your confirmation for your pickup time and look for the entrance in this photo. Have your order name ready at the counter.",
    instagram: "Your pickup door, from the street. Save this photo and check your confirmation for the time to stop by.",
    check: "Confirm the entrance before scheduling. If instructions change, update the post and the order confirmation together."
  }
];

export default function SampleCalendarPage() {
  return (
    <PageShell
      badge="Sample calendar"
      title="Four weeks of Facebook and Instagram posts for a neighborhood bakery"
      intro="This worked example starts with one customer question each week. Use the captions as a starting point and replace the ordering instructions with your own."
      breadcrumbs={breadcrumbs}
    >
      <SchemaJsonLd data={schema} />
      <ol className="grid gap-6 lg:grid-cols-2">
        {weeks.map((week, index) => (
          <li key={week.title} className="rounded-3xl border border-ocean/15 bg-white p-6 shadow-soft sm:p-8">
            <p className="text-sm font-bold text-ocean">Week {index + 1}</p>
            <h2 className="mt-1 font-heading text-3xl text-ink">{week.title}</h2>
            <p className="mt-3 leading-relaxed">{week.asset}</p>
            <dl className="mt-5 space-y-4">
              {[["Facebook caption", week.facebook], ["Instagram caption", week.instagram], ["Before publishing", week.check]].map(([label, body]) => (
                <div key={label}>
                  <dt className="text-sm font-bold text-ink">{label}</dt>
                  <dd className="mt-1 leading-relaxed text-ink/80">{body}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
      <section className="mt-8 rounded-3xl bg-skyMint p-7 sm:p-9">
        <h2 className="font-heading text-3xl text-ink">Make next month’s calendar from this month’s replies</h2>
        <p className="mt-3 max-w-3xl leading-relaxed">Ask the person taking orders which post customers mentioned. If people saved the sizing photos but still asked how many guests each cake serves, add a baker-approved serving guide. If people asked about pickup after seeing the door photo, add a landmark to the confirmation email. Count inquiries and confirmed orders separately.</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 font-bold text-ocean">
          <Link className="underline" href="/services/facebook-instagram-management">Facebook and Instagram management</Link>
          <Link className="underline" href="/blog/local-business-social-media-strategy">Build your local content strategy</Link>
          <Link className="underline" href="/industries/social-media-for-coffee-shops">Social media ideas for coffee shops</Link>
          <Link className="underline" href="/pricing#tier-1">See the $400 Meta plan</Link>
        </div>
      </section>
    </PageShell>
  );
}
