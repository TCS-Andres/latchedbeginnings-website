/**
 * Service catalog. Drives /services and /services/[slug]: image hero, a
 * four-card scope section, alternating ping-pong content sections, FAQ, related
 * services, then the shared testimonials, steps, and checklist sections
 * (rendered by the page template).
 *
 * Positioning: Latched Beginnings is a dental practice focused on infant tongue
 * ties and lip ties. Feeding is assessed as part of the tie evaluation and
 * followed after a release; the practice does not offer standalone lactation
 * consulting, so copy should never read like a lactation office.
 *
 * Clinical claims follow the AAPD frenulum policy (rev. 2022), the AAP 2024
 * clinical report on ankyloglossia, the AAO-HNS 2020 clinical consensus
 * statement, and the 2017 Cochrane review on frenotomy. Keep lip tie language
 * cautious, never promise outcomes, and never claim that aftercare exercises
 * prevent reattachment. Brand voice, no em dashes.
 */

import { site } from "@/lib/site";

export type ScopeCard = { title: string; body: string };

export type ServiceSection = {
  eyebrow: string;
  heading: string;
  body: string;
  /** Optional sub-points rendered as a checklist under the body */
  bullets?: { title: string; body: string }[];
  image: string;
  imageSlot: string;
  imageShape?: "rounded" | "arch" | "soft";
  /**
   * Presentation only. "split" (default) renders the alternating image and
   * text row. "steps" renders the bullets as a numbered "what to expect"
   * sequence, for sections whose bullets happen in order.
   */
  layout?: "split" | "steps";
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  navTitle: string;
  /** One-line card summary used on the homepage + services overview */
  excerpt: string;
  /** Photo slot label for the overview/homepage cards */
  photoSlot: string;
  /** Card photo for the overview, homepage, and related cards. Defaults to /images/photos/service-<slug>.jpg */
  cardImage?: string;
  /** Slugs shown in the Related Services section, in order. Defaults to every other service. */
  related?: string[];
  hero: {
    eyebrow: string;
    /** Emotional lead line shown above the H1 */
    title: string;
    /** Rendered as the page H1 */
    subhead: string;
    /** SEO-forward declarative intro */
    intro: string;
    image: string;
    imageSlot: string;
  };
  scope: {
    eyebrow: string;
    title: string;
    intro: string;
    cards: ScopeCard[];
  };
  sections: ServiceSection[];
  faqs: { question: string; answer: string }[];
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
};

const SERVICE_IMG = "/images/photos";

const AREA_TOWNS = "Round Rock, Cedar Park, Pflugerville, Leander, and Georgetown";

const COST_ANSWER = `Cost depends on your baby's evaluation and care plan, and coverage for infant tie care varies widely between insurance plans. Call us at ${site.phone} and our team will walk you through current fees and what to expect for your family.`;

export const services: Service[] = [
  {
    slug: "consultations",
    title: "Tongue & Lip Tie Evaluations",
    shortTitle: "Tongue & Lip Tie Evaluation",
    navTitle: "Tongue & Lip Tie Evaluation",
    excerpt:
      "An unhurried exam of how your baby's tongue and lips move during a real feed, with an honest answer about whether a tie is part of the problem.",
    photoSlot: "Dr. Culotta and her team with a young patient",
    related: ["co2-laser-tongue-tie-release", "lip-tie-release", "post-op-care"],
    hero: {
      eyebrow: "Tongue & Lip Tie Evaluation",
      title: "Clear, Honest Answers About Your Baby's Mouth",
      subhead: "Tongue & Lip Tie Evaluation for Babies in Austin",
      intro:
        "A good tongue tie evaluation answers one honest question: is something in your baby's mouth making feeding harder than it should be? At Latched Beginnings, a dental practice in Austin focused on infant tongue and lip ties, Dr. Kacie Culotta, DMD watches your baby feed, checks how the tongue and lips really move, and tells you plainly what she sees.",
      image: `${SERVICE_IMG}/service-consultations.jpg`,
      imageSlot: "Dr. Culotta and her team with a young patient",
    },
    scope: {
      eyebrow: "What We Look At",
      title: "Function First, Not Just Appearance",
      intro:
        "The American Academy of Pediatric Dentistry notes that how a frenulum looks doesn't reliably predict how it works. A tie that looks tight can function well, and one that looks mild can still hold the tongue back. So the evaluation centers on how your baby moves and feeds.",
      cards: [
        {
          title: "How the Tongue Moves",
          body: "We check whether your baby's tongue can lift toward the roof of the mouth, reach past the gums, move side to side, and cup around a nipple. Lift matters most for feeding.",
        },
        {
          title: "How the Lips Seal",
          body: "We look at whether the upper lip can roll outward and stay relaxed around the breast or bottle, rather than where the lip tissue happens to attach.",
        },
        {
          title: "How Your Baby Feeds",
          body: "When your baby is ready to eat, we watch a feed: latch depth, suck and swallow rhythm, clicking, leaking, and how long it takes. We also ask about weight gain and your comfort.",
        },
        {
          title: "What Else Could Be Going On",
          body: "Body tension, a strong head-turn preference, nasal congestion, reflux, jaw position, low muscle tone, and milk supply can all affect feeding. We look for these before anyone talks about a release.",
        },
      ],
    },
    sections: [
      {
        eyebrow: "Signs That Bring Families In",
        heading: "When to Book a Tongue Tie Evaluation",
        body: "Most families reach us after weeks of feeds that feel harder than they should. None of these signs proves a tie on its own, because each one has several possible causes. That is exactly why a careful, in-person evaluation is worth more than a quick look or a photo.",
        bullets: [
          {
            title: "At the breast",
            body: "A shallow latch that keeps slipping, clicking sounds, falling asleep early in feeds, or feeds that seem to go on forever.",
          },
          {
            title: "With a bottle",
            body: "Milk leaking from the corners of the mouth, frequent breaks to catch a breath, or a lot of swallowed air.",
          },
          {
            title: "For you",
            body: "Nipple pain, creasing, or damage that hasn't improved with positioning help.",
          },
          {
            title: "Growth and comfort",
            body: "Slow weight gain, a baby who seems hungry soon after eating, or lots of gas after feeds.",
          },
        ],
        image: `${SERVICE_IMG}/value-2.jpg`,
        imageSlot: "Parent cradling a newborn",
        imageShape: "arch",
      },
      {
        eyebrow: "What Happens at the Visit",
        heading: "Your Baby's Evaluation, Step by Step",
        body: "Come ready to feed, with whatever you normally use, and bring any notes from your pediatrician or lactation consultant. Here is how the visit goes.",
        bullets: [
          {
            title: "We listen",
            body: "How feeds are going, what you've tried, who else is helping, and what your gut is telling you. This is often where the most useful information comes out.",
          },
          {
            title: "We watch a feed",
            body: "If your baby is hungry, we observe a feed at the breast, the bottle, or both. A real feed shows us things a quick exam never will.",
          },
          {
            title: "Dr. Culotta examines",
            body: "She gently checks your baby's tongue, lips, cheeks, palate, and jaw, along with how your baby's body holds tension.",
          },
          {
            title: "We talk it through",
            body: "She shows you what she found, connects it to what you're seeing at home, and lays out your options, including waiting or trying other support first.",
          },
        ],
        image: `${SERVICE_IMG}/newborn-care.jpg`,
        imageSlot: "Team member holding a newborn in the office",
        layout: "steps",
      },
      {
        eyebrow: "Honest Recommendations",
        heading: "Not Every Baby Needs a Release",
        body: "A tongue tie release makes the most sense when the tie clearly limits how the tongue works and feeding hasn't improved with other support, which matches the American Academy of Pediatrics' 2024 guidance. Some families leave with a release plan. Others leave with a referral for feeding therapy, lactation help, or bodywork, or with the good news that feeding is on track. If Dr. Culotta does recommend a release, you'll know why, what it involves, the risks, and the alternatives, including not treating. The decision is always yours, on your timeline.",
        image: `${SERVICE_IMG}/story.jpg`,
        imageSlot: "Family holding their baby together",
      },
      {
        eyebrow: "Feeding After Release",
        heading: "We Keep Watching How Your Baby Feeds",
        body: "If your baby has a release here, we don't only check the healing. We recheck feeding at follow-up visits, help with latch and positioning while your baby learns to use a new range of motion, and stay in touch with your IBCLC, pediatrician, feeding therapist, or bodyworker so everyone works from the same plan. Dr. Culotta is also a Certified Lactation Counselor, which helps her connect what she sees in the mouth with what you feel during feeds.",
        image: `${SERVICE_IMG}/service-post-op-care.jpg`,
        imageSlot: "Mother feeding a content baby",
      },
    ],
    faqs: [
      {
        question: "How do I know if my baby needs a tongue tie evaluation?",
        answer:
          "Book an evaluation when feeding stays hard despite good support: a latch that keeps slipping, clicking, long feeds, slow weight gain, or nipple pain that isn't getting better. Tongue tie is fairly common, with estimates from about 4 to 11 percent of newborns depending on how it's defined, but many tongue-tied babies feed well. The evaluation tells you whether a tie is actually part of your baby's feeding problem.",
      },
      {
        question: "What happens during an infant tongue tie evaluation?",
        answer:
          "We listen to your feeding history, watch a feed if your baby is hungry, and Dr. Culotta gently examines how your baby's tongue, lips, and cheeks move. She also looks for other causes of feeding trouble, such as body tension or nasal congestion. Then she explains what she found and walks you through your options before you leave.",
      },
      {
        question: "Is Latched Beginnings a lactation consultant office?",
        answer:
          "No. Latched Beginnings is a dental practice focused on tongue ties and lip ties in babies. Dr. Kacie Culotta, DMD is a dentist who is also a Certified Lactation Counselor, so feeding is part of every tie evaluation, but we don't replace an IBCLC. For ongoing help with latch, milk supply, or pumping, we'll point you to trusted lactation consultants in Austin and work alongside them.",
      },
      {
        question: "Who can evaluate a tongue tie in a baby?",
        answer:
          "Pediatricians, pediatric ENT surgeons, dentists trained in infant oral ties, and lactation consultants all play a role, and the American Academy of Pediatrics encourages a team approach. Lactation consultants are experts in latch and milk transfer. A dentist like Dr. Culotta examines the structure and movement of the mouth and can perform a release if one is needed.",
      },
      {
        question: "Can you diagnose a tongue tie or lip tie from a photo?",
        answer:
          "Not reliably. A photo shows how the tissue looks, not how your baby's tongue and lips work during a feed. In one study of newborn lip photos, every baby had an upper lip frenulum, and experienced clinicians rarely agreed with each other on how to grade the same lip. That's why we evaluate in person.",
      },
      {
        question: "What else can look like a tongue tie?",
        answer:
          "Several things cause the same symptoms: a shallow latch from positioning, body tension or torticollis, nasal congestion, reflux, a small or set-back lower jaw, low muscle tone, and milk supply issues. Dental and ENT guidance both recommend checking for other causes before a release, especially in babies under 2 weeks old.",
      },
      {
        question: "What if my baby doesn't need a tongue tie release?",
        answer:
          "Then you leave with a different plan, not empty-handed. That might be a referral to a lactation consultant, feeding therapist, or bodyworker, changes to positioning or bottle choice, or reassurance that feeding is on track. A panel of pediatric ENT surgeons agreed that feeding difficulty and nipple pain in babies with tongue tie can resolve without surgery, so trying other support first is often the right call.",
      },
      {
        question: "Should I see a lactation consultant before a tongue tie evaluation?",
        answer:
          "It often helps to do both. An IBCLC sees how latch and milk transfer look over several feeds, and their notes make our evaluation more useful. If you haven't seen one yet, you can still book with us, and we can suggest trusted lactation consultants in Austin.",
      },
      {
        question: "How early can a newborn be evaluated for tongue tie?",
        answer:
          "A baby can be evaluated in the first days of life, so if feeds are hard, there's no reason to wait. In babies under 2 weeks old, dental guidance calls for an extra careful look at other causes of feeding trouble before any release, and Dr. Culotta follows that.",
      },
      {
        question: "What should I bring to my baby's evaluation?",
        answer:
          "Come ready to feed. Bring what you normally use, such as a nursing pillow, bottles, or a nipple shield, plus your baby's recent weight checks and any notes from your pediatrician or lactation consultant. A short list of your questions helps too.",
      },
      {
        question: "Does insurance cover a tongue tie evaluation?",
        answer: `Coverage for infant tongue tie care varies widely between plans, and it can depend on whether a plan treats the visit as dental or medical. Call us at ${site.phone} before your visit and our team will explain what to expect for your family.`,
      },
      {
        question: "Where can I get a tongue tie evaluation in Austin?",
        answer: `At Latched Beginnings, ${site.address.full}, in Mueller. Dr. Kacie Culotta, DMD evaluates babies for tongue and lip ties, and families visit us from across the Austin area, including ${AREA_TOWNS}.`,
      },
    ],
    metaTitle: "Tongue & Lip Tie Evaluation for Babies in Austin, TX",
    metaDescription:
      "Unhurried tongue and lip tie evaluations for babies in Austin, TX with Dr. Kacie Culotta, DMD. We watch your baby feed and check function, not just looks.",
    primaryKeyword: "tongue tie evaluation Austin",
  },

  {
    slug: "co2-laser-tongue-tie-release",
    title: "CO2 Laser Tongue Tie Release",
    shortTitle: "Tongue Tie Release",
    navTitle: "Tongue Tie Release",
    excerpt:
      "A quick, gentle CO2 laser release when a tongue tie is limiting feeding, with follow-up visits that check healing and how your baby feeds.",
    photoSlot: "Newborn during gentle laser care",
    related: ["consultations", "lip-tie-release", "post-op-care"],
    hero: {
      eyebrow: "Tongue Tie Release",
      title: "Precision Care for Tongue-Tied Infants",
      subhead: "Tongue Tie Release for Babies in Austin",
      intro:
        "A tongue tie release, or frenectomy, frees the tight band of tissue under the tongue so it can lift and move the way feeding needs. At Latched Beginnings in Austin, Dr. Kacie Culotta, DMD performs gentle CO2 laser tongue tie releases for babies, only after a careful evaluation shows the tie is limiting feeding.",
      image: `${SERVICE_IMG}/service-co2-laser-tongue-tie-release.jpg`,
      imageSlot: "Newborn being gently cradled during care",
    },
    scope: {
      eyebrow: "Our Approach",
      title: "What You Can Count On",
      intro:
        "Four things hold true for every baby who comes to us for a tongue tie release.",
      cards: [
        {
          title: "Evaluation Before Anything Else",
          body: "We recommend a release only when a tongue tie limits how your baby's tongue works and feeding hasn't improved with other support. If your baby doesn't need one, we'll say so.",
        },
        {
          title: "A Dentist Focused on Infant Ties",
          body: "Dr. Kacie Culotta, DMD is a laser-certified dentist whose practice centers on babies with tongue and lip ties. As a Certified Lactation Counselor, she also looks closely at feeding.",
        },
        {
          title: "The LightScalpel CO2 Laser",
          body: "The CO2 laser seals small blood vessels as it works, so bleeding is usually minimal and stitches aren't needed.",
        },
        {
          title: "Follow-Up That Tracks Feeding",
          body: "We recheck healing and feeding after the release and keep your pediatrician, IBCLC, or bodyworker in the loop.",
        },
      ],
    },
    sections: [
      {
        eyebrow: "What a Tongue Tie Is",
        heading: "When the Tongue Can't Lift and Move Freely",
        body: "Everyone has a lingual frenulum, the fold of tissue under the tongue. In some babies it's short, thick, or attached close to the tip, and it keeps the tongue from lifting, reaching past the gums, and cupping around the breast or bottle. Estimates range from about 4 to 11 percent of newborns, depending on how tongue tie is defined, and plenty of those babies feed well anyway. A tie becomes worth treating when it changes how your baby feeds, and that is what Dr. Culotta looks for.",
        image: `${SERVICE_IMG}/laser.jpg`,
        imageSlot: "Close-up of a calm, alert baby",
        imageShape: "arch",
      },
      {
        eyebrow: "Release Day",
        heading: "What Happens During a Laser Tongue Tie Release",
        body: "Most parents feel nervous before a release. Knowing what to expect helps, so here is how the appointment goes.",
        bullets: [
          {
            title: "Before",
            body: "Dr. Culotta reviews the plan with you and answers every question. We use comfort measures suited to your baby's age and explain each one before we start.",
          },
          {
            title: "The release",
            body: "She uses the LightScalpel CO2 laser to release the tight tissue under the tongue. The release itself takes very little time.",
          },
          {
            title: "Right after",
            body: "Many babies settle quickly and are ready to feed soon after.",
          },
          {
            title: "Going home",
            body: "You leave with your aftercare plan, guidance for the next few feeds, and a way to reach our team with questions.",
          },
        ],
        image: `${SERVICE_IMG}/value-2.jpg`,
        imageSlot: "Parent cradling a newborn",
        layout: "steps",
      },
      {
        eyebrow: "Why the CO2 Laser",
        heading: "Gentle, Precise, and Honest About the Evidence",
        body: "Dr. Culotta uses the LightScalpel CO2 laser because it lets her release tissue precisely while sealing small blood vessels, and the American Academy of Pediatric Dentistry notes that laser releases are associated with good control of bleeding and no need for stitches. You should also know the other side: the American Academy of Pediatrics' 2024 report found no evidence that a laser leads to better feeding results than sterile scissors. The tool matters less than a careful evaluation, an experienced hand, and good follow-up, so that is where we put our attention.",
        bullets: [
          {
            title: "Minimal bleeding",
            body: "The laser seals tiny blood vessels as it releases the tissue.",
          },
          {
            title: "No stitches",
            body: "The site heals on its own, usually over one to two weeks.",
          },
          {
            title: "Precise control",
            body: "Dr. Culotta controls exactly how much tissue she releases.",
          },
        ],
        image: "/images/dr-kacie-with-child.jpg",
        imageSlot: "Dr. Culotta with a young patient in the office",
      },
      {
        eyebrow: "Healing and Follow-Up",
        heading: "The First Two Weeks After a Release",
        body: "Expect your baby to be fussier than usual for the first few days, and feeds may feel a little disorganized while your baby learns to use a new range of motion. A white or yellow patch forms where the release was done. That is normal healing, not infection, and it fades over one to two weeks. We schedule follow-up visits to check healing and feeding and adjust the plan as needed. Call us if bleeding doesn't stop with gentle pressure, if your baby has a fever, or if your baby refuses to feed. For an emergency, call 911.",
        image: `${SERVICE_IMG}/service-post-op-care.jpg`,
        imageSlot: "Mother feeding a content baby",
      },
    ],
    faqs: [
      {
        question: "How much does a tongue tie release cost in Austin?",
        answer: COST_ANSWER,
      },
      {
        question: "Is a frenectomy painful for a newborn?",
        answer:
          "Your baby will feel the release, and most babies cry during it, much like they do for a shot. We use comfort measures throughout, the release itself is quick, and many babies settle soon after, often while feeding. Some extra fussiness over the first few days is common, and we'll talk through comfort options for your baby's age before you go home.",
      },
      {
        question: "What age is best for a tongue tie release?",
        answer:
          "There's no single best age. When a tongue tie is clearly limiting feeding and other support hasn't helped, a panel of pediatric ENT surgeons advises releasing it as soon as possible after diagnosis. Babies can have a release in the first weeks of life or months later. If feeding is going well, there's no need to release a tie just to prevent future problems.",
      },
      {
        question: "Is 4 months too late for a tongue tie release?",
        answer:
          "No. There's no upper age limit for a tongue tie release, and babies 4 months and older can still benefit when a tie is limiting feeding. Older babies have more practiced feeding habits, so we plan for extra feeding support afterward while your baby adjusts.",
      },
      {
        question: "How long does a baby's tongue tie release take to heal?",
        answer:
          "Most release sites heal over about one to two weeks. In the first few days a white or yellow patch forms under the tongue, which is normal healing tissue, not infection. Fussiness is usually most noticeable in those first days and eases as the site heals, and we check healing at your follow-up visits.",
      },
      {
        question: "Why use a CO2 laser instead of scissors?",
        answer:
          "Both can release a tongue tie well. Dr. Culotta uses the LightScalpel CO2 laser because it seals small blood vessels as it works, so bleeding is usually minimal and no stitches are needed. The American Academy of Pediatrics' 2024 report found no evidence that lasers lead to better feeding outcomes than scissors, so a careful evaluation and good follow-up matter more than the tool.",
      },
      {
        question: "Will a tongue tie release fix breastfeeding?",
        answer:
          "It can help, but no release comes with a guarantee. A Cochrane review of 5 randomized trials with 302 babies found that releasing a tongue tie reduced nursing parents' nipple pain in the short term, while the effect on the baby's feeding was less consistent. Breastfeeding has many moving parts, so we pair a release with feeding support and follow-up.",
      },
      {
        question: "Can a tongue tie resolve on its own?",
        answer:
          "Feeding problems linked to a tongue tie sometimes improve without a release. A panel of pediatric ENT surgeons agreed that breastfeeding difficulty and nipple pain in babies with tongue tie can resolve without surgery, often with lactation help, positioning changes, or bodywork. That's why we try those options when they make sense and recommend a release only when the tie keeps limiting feeding.",
      },
      {
        question: "What are the risks of a tongue tie release?",
        answer:
          "Serious complications are rare. Possible risks include bleeding, infection, scarring, a small mucus cyst, a period of feeding refusal, and the tissue reattaching or healing back tighter than hoped. We review these, along with the option of not treating, before you decide.",
      },
      {
        question: "Can a lip tie be released at the same visit?",
        answer:
          "Yes, if the evaluation shows your baby's upper lip is also restricted enough to affect feeding. Lip ties are more debated than tongue ties, so Dr. Culotta is especially careful there and will explain her reasoning. You can read more on our Lip Tie Release page.",
      },
      {
        question: "Do babies sleep better after a tongue tie release?",
        answer:
          "Some parents notice better sleep once feeds become easier, but research hasn't shown that a release improves sleep by itself, and we won't promise it. What we can do is check whether feeding is the reason your baby isn't settling, and help with that.",
      },
      {
        question: "Do you see families from outside Austin?",
        answer: `Yes. Our office is at ${site.address.full}, in Mueller, and we care for families from across the Austin area, including ${AREA_TOWNS}.`,
      },
    ],
    metaTitle: "Tongue Tie Release in Austin, TX | Laser Frenectomy",
    metaDescription:
      "Gentle CO2 laser tongue tie release for babies in Austin, TX with Dr. Kacie Culotta, DMD. A careful evaluation first, a quick frenectomy, and real follow-up.",
    primaryKeyword: "tongue tie release Austin",
  },

  {
    slug: "lip-tie-release",
    title: "Lip Tie Release",
    shortTitle: "Lip Tie Release",
    navTitle: "Lip Tie Release",
    excerpt:
      "A careful look at whether your baby's upper lip is truly restricted, and a gentle CO2 laser release only when it's getting in the way of feeding.",
    photoSlot: "Mother cradling her newborn by a window",
    cardImage: `${SERVICE_IMG}/hero.jpg`,
    related: ["consultations", "co2-laser-tongue-tie-release", "post-op-care"],
    hero: {
      eyebrow: "Lip Tie Release",
      title: "Careful Answers About Your Baby's Upper Lip",
      subhead: "Lip Tie Release for Babies in Austin",
      intro:
        "Every baby has a small fold of tissue joining the upper lip to the gums, and in newborns it often reaches right down to the gum line. That alone isn't a problem. At Latched Beginnings in Austin, Dr. Kacie Culotta, DMD checks how your baby's upper lip moves and seals during feeds, and recommends a lip tie release only when it's truly restricted.",
      image: `${SERVICE_IMG}/collaborative-care.jpg`,
      imageSlot: "Gloved hands gently cradling a newborn",
    },
    scope: {
      eyebrow: "Our Approach",
      title: "How We Think About Lip Ties",
      intro:
        "Lip ties are one of the most debated topics in infant feeding. Here is where we stand, so you know what to expect from us.",
      cards: [
        {
          title: "Function Over Appearance",
          body: "A lip frenulum that attaches low on the gums is common in newborns. We judge how the lip moves and seals during a feed, not where the tissue attaches.",
        },
        {
          title: "Honest About the Evidence",
          body: "Research on lip ties is thinner than for tongue ties, and experts disagree about how much they affect feeding. We'll tell you what's known and what isn't.",
        },
        {
          title: "Released Only When Restricted",
          body: "If the upper lip can't roll outward and it's affecting your baby's seal at the breast or bottle, a release may be worth considering. If not, we leave it alone.",
        },
        {
          title: "The Same Careful Follow-Up",
          body: "If we release a lip tie, we follow healing and feeding just as closely as we do after a tongue tie release.",
        },
      ],
    },
    sections: [
      {
        eyebrow: "What a Lip Tie Is",
        heading: "Every Baby Has an Upper Lip Frenulum",
        body: "Gently lift your baby's upper lip and you'll see a thin fold of tissue running from the lip to the gums. That's the labial frenulum. In one study of newborns, every baby had one, and 83 percent attached right at the gum line. The attachment also tends to sit low in infancy and move higher as the jaw grows. So a lip tie can't be diagnosed from a glance or a photo. What matters is whether the lip is tight enough to keep it from rolling outward during feeds.",
        image: `${SERVICE_IMG}/value-1.jpg`,
        imageSlot: "Newborn held gently in a parent's hands",
        imageShape: "arch",
      },
      {
        eyebrow: "Signs Worth Checking",
        heading: "When to Have Your Baby's Lip Evaluated",
        body: "Parents usually notice the lip once feeding is already hard. These signs can come from the lip, but they can just as easily come from the tongue, positioning, or body tension, so they point to an evaluation rather than a diagnosis.",
        bullets: [
          {
            title: "The lip tucks in",
            body: "The upper lip rolls inward during feeds and is hard to gently flip out.",
          },
          {
            title: "The seal breaks",
            body: "Milk leaks from the corners of the mouth, or you hear clicking as suction slips.",
          },
          {
            title: "A shallow latch",
            body: "Your baby slides toward the tip of the nipple or bottle instead of staying deep.",
          },
        ],
        image: `${SERVICE_IMG}/referrals.jpg`,
        imageSlot: "Parents holding their baby close",
      },
      {
        eyebrow: "What the Research Says",
        heading: "An Honest Look at the Lip Tie Evidence",
        body: "You deserve the full picture. The American Academy of Pediatric Dentistry notes that a severely restrictive upper lip has been linked with breastfeeding and bottle-feeding difficulty, but says a lip frenulum should not be released based on how it looks alone, and calls for more research. A panel of pediatric ENT surgeons agreed that an upper lip frenulum is normal in infants and that lip tie is being overdiagnosed in some communities. The American Academy of Pediatrics' 2024 guidance for parents goes further and says lip tie surgery won't improve breastfeeding. Dr. Culotta takes that caution seriously. She reserves lip releases for babies whose upper lip is clearly restricted during feeds, and she'll tell you plainly whether she thinks your baby is one of them.",
        image: `${SERVICE_IMG}/laser.jpg`,
        imageSlot: "Close-up of a calm, alert baby",
      },
      {
        eyebrow: "If a Release Is Recommended",
        heading: "What a Laser Lip Tie Release Involves",
        body: "A lip tie release, also called a labial frenectomy, is done in our office with the LightScalpel CO2 laser. If your baby also needs a tongue tie release, both can usually be done at the same visit. We use comfort measures throughout, the release itself is quick, and the laser seals small blood vessels, so bleeding is usually minimal and no stitches are needed. A white or yellow patch forms inside the lip as it heals over one to two weeks, and we see you for follow-up to check healing and feeding.",
        image: `${SERVICE_IMG}/team-newborn.jpg`,
        imageSlot: "The Latched Beginnings team with a newborn",
      },
    ],
    faqs: [
      {
        question: "What does a lip tie look like?",
        answer:
          "When you gently lift your baby's upper lip, you'll see a thin fold of tissue running from the inside of the lip to the gums. In newborns it often reaches down to the gum ridge, even in babies who feed well, so its look alone doesn't tell you much. A lip tie that matters is one tight enough that the lip can't roll outward during feeds.",
      },
      {
        question: "Does a lip tie affect breastfeeding?",
        answer:
          "Sometimes, but less often than many parents are told. In severe cases a restricted upper lip has been linked with breast and bottle feeding difficulty. But the American Academy of Pediatric Dentistry notes that how a lip frenulum looks has not been shown to match breastfeeding success, and the American Academy of Pediatrics says lip tie surgery won't improve breastfeeding. We watch how your baby's lip behaves during a real feed before drawing any conclusions.",
      },
      {
        question: "When is a lip tie release necessary?",
        answer:
          "Only when your baby's upper lip is restricted enough to interfere with feeding and other causes have been looked at. The American Academy of Pediatric Dentistry says a lip frenulum shouldn't be released based on appearance alone, and we agree. If your baby's lip moves and seals well, we'll leave it alone.",
      },
      {
        question: "Should a lip tie and tongue tie be released at the same time?",
        answer:
          "Not automatically. When a baby needs a tongue tie release, Dr. Culotta looks separately at whether the upper lip is also restricting feeding, and if both are, they can be released in the same visit. Expert panels haven't agreed on whether to release both together or to release the tongue first and reassess, so we'll talk through what makes sense for your baby.",
      },
      {
        question: "How is a lip tie release done?",
        answer:
          "Dr. Culotta uses the LightScalpel CO2 laser to release the tight tissue between the upper lip and gums, a procedure also called a labial frenectomy. We use comfort measures throughout, the release itself is quick, and the laser seals small blood vessels, so bleeding is usually minimal and no stitches are needed.",
      },
      {
        question: "What is the recovery time after a baby's lip tie release?",
        answer:
          "Most babies heal over about one to two weeks. A white or yellow patch forms on the inside of the lip in the first few days, which is normal healing, not infection. Fussiness is usually most noticeable in those first days, and we check healing and feeding at your follow-up visits.",
      },
      {
        question: "Is a lip tie release painful for a baby?",
        answer:
          "Your baby will feel it, and most babies cry during the release. Numbing and comfort measures help, the release itself is quick, and many babies settle soon after, often while feeding. The lip may be tender for the first few days, and we'll talk through comfort options for your baby's age.",
      },
      {
        question: "Will a lip tie cause a gap between my child's front teeth?",
        answer:
          "Not necessarily. Gaps between baby teeth are common and often close as permanent teeth come in. A panel of pediatric ENT surgeons agreed that releasing a lip tie in infancy won't prevent a gap later, and the American Academy of Pediatric Dentistry advises against surgery for a gap before the permanent canines erupt, usually around ages 11 to 12.",
      },
      {
        question: "Can a lip tie cause cavities?",
        answer:
          "A link between lip ties and cavities hasn't been proven. A tight upper lip can make it harder to clean along the top front gums once teeth arrive, so the American Academy of Pediatric Dentistry suggests extra cleaning there, such as gently wiping inside the upper lip after feeds. We're happy to show you how.",
      },
      {
        question: "How much does a lip tie release cost?",
        answer: COST_ANSWER,
      },
      {
        question: "Where can I get a lip tie evaluated in Austin?",
        answer: `At Latched Beginnings, ${site.address.full}, in Mueller. Dr. Kacie Culotta, DMD evaluates babies for tongue and lip ties and performs releases when they're needed. Families visit us from across the Austin area, including ${AREA_TOWNS}.`,
      },
    ],
    metaTitle: "Lip Tie Release for Babies in Austin, TX",
    metaDescription:
      "Careful lip tie evaluation and gentle CO2 laser lip tie release for babies in Austin, TX with Dr. Kacie Culotta, DMD. We release only when the lip limits feeding.",
    primaryKeyword: "lip tie release Austin",
  },

  {
    slug: "post-op-care",
    title: "Post-Operative Care",
    shortTitle: "Post-Op Care",
    navTitle: "Post-Op Care",
    excerpt:
      "Thoughtful support after a release, with follow-up visits that check healing and how your baby is feeding.",
    photoSlot: "Mother nursing a content baby",
    related: ["consultations", "co2-laser-tongue-tie-release", "lip-tie-release"],
    hero: {
      eyebrow: "Post-Op Care",
      title: "Healing with Confidence",
      subhead: "Comprehensive Post-Op Care for You and Your Baby",
      intro:
        "Frenectomy aftercare in Austin matters as much as the release itself. Your journey does not end after the procedure. At Latched Beginnings, we support you every step of the way with tailored post-operative care designed around comfortable healing and feeding. From feeding guidance to gentle aftercare at home, Dr. Kacie Culotta gives you the tools, knowledge, and follow-up to help you and your baby thrive.",
      image: `${SERVICE_IMG}/service-post-op-care.jpg`,
      imageSlot: "Mother nursing a content baby at home",
    },
    scope: {
      eyebrow: "Service Offer",
      title: "Scope Our Services",
      intro:
        "Recovery is a journey, and we walk it with you from the first day home.",
      cards: [
        {
          title: "Expert Guidance Every Step of the Way",
          body: "Dr. Kacie Culotta provides personalized post-op care plans tailored to your baby's unique needs.",
        },
        {
          title: "Healing and Feeding Together",
          body: "We watch how the release site heals and how your baby feeds, and we keep your baby's other providers in the loop.",
        },
        {
          title: "Comfort Through Healing",
          body: "Our care focuses on keeping your baby as comfortable as possible and feeding well while the site heals.",
        },
        {
          title: "Ongoing Support for Long-Term Success",
          body: "You are not alone. Our team is here to help you navigate the post-op period with confidence.",
        },
      ],
    },
    sections: [
      {
        eyebrow: "A Personalized Care Plan",
        heading: "A Plan Tailored to Your Baby's Needs",
        body: "Every baby is unique. After the procedure, we provide a personalized plan for your baby, including feeding adjustments and gentle aftercare steps, and we adjust it as your baby heals.",
        image: `${SERVICE_IMG}/value-1.jpg`,
        imageSlot: "Mother smiling with her baby",
        imageShape: "arch",
      },
      {
        eyebrow: "Gentle Aftercare at Home",
        heading: "Simple Steps You Can Do at Home",
        body: "Dr. Culotta shows you, step by step, the gentle aftercare she recommends for your baby and explains the reason for each part. The focus is your baby's comfort and feeding, and if anything makes feeds harder, tell us and we will adjust the plan.",
        image: `${SERVICE_IMG}/service-consultations.jpg`,
        imageSlot: "Hands gently supporting a baby",
      },
      {
        eyebrow: "Feeding After Release",
        heading: "Helping Your Baby Feed With a New Range of Motion",
        body: "Feeding often feels different for a few days after a release while your baby learns to use the tongue and lips in a new way. We recheck feeding at follow-up visits, help with latch and positioning changes, and coordinate with your IBCLC, pediatrician, or feeding therapist so you get consistent advice. Dr. Culotta is also a Certified Lactation Counselor, so feeding questions are part of every follow-up.",
        image: `${SERVICE_IMG}/referrals.jpg`,
        imageSlot: "Mother and baby cheek to cheek",
      },
      {
        eyebrow: "Follow-Up Care",
        heading: "Supporting Your Baby's Journey Every Step of the Way",
        body: "Healing is a journey, and we are with you throughout. Our follow-up appointments monitor your baby's progress, address any concerns, and adjust the care plan so recovery goes as smoothly as possible.",
        image: `${SERVICE_IMG}/story.jpg`,
        imageSlot: "Family holding their baby together",
      },
    ],
    faqs: [
      {
        question: "What does aftercare involve?",
        answer:
          "You will receive a customized plan with gentle aftercare steps, feeding guidance, and a schedule for follow-ups. Dr. Culotta shows you each step and explains why she recommends it.",
      },
      {
        question: "Is the aftercare difficult?",
        answer:
          "It is simple once you see it, and we will show you exactly what to do. We are here for questions along the way, so you never feel like you are doing this alone.",
      },
      {
        question: "How long does healing take?",
        answer:
          "Most release sites heal over about one to two weeks, with the most noticeable changes in the first few days. We monitor progress at follow-ups and adjust the plan as needed so your baby feeds and heals comfortably.",
      },
      {
        question: "What if my baby is fussy after the procedure?",
        answer:
          "Some fussiness can be normal as your baby adjusts. We will guide you on comfort measures and feeding, and our team stays reachable so you have support and reassurance when you need it.",
      },
    ],
    metaTitle: "Frenectomy Aftercare & Post-Op Support in Austin, TX",
    metaDescription:
      "Frenectomy aftercare and post-op support in Austin, TX. Customized care plans, feeding support after release, and follow-up visits from Latched Beginnings.",
    primaryKeyword: "post-frenectomy aftercare",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Card photo for a service (overview, homepage, and related cards). */
export function serviceCardImage(service: Service): string {
  return service.cardImage ?? `${SERVICE_IMG}/service-${service.slug}.jpg`;
}

/** Related services for a page: the curated list if set, otherwise every other service. */
export function getRelatedServices(service: Service): Service[] {
  const slugs =
    service.related ??
    services.filter((s) => s.slug !== service.slug).map((s) => s.slug);
  return slugs
    .map((slug) => getService(slug))
    .filter((s): s is Service => Boolean(s));
}
