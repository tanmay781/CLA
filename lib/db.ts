import bcrypt from "bcryptjs";
import { ObjectId } from "mongodb";
import { getDb } from "./mongodb";
import { siteConfig } from "./site-config";

export type PageMetaKey = "global" | "/" | "/contact" | "/blog";

export type PageMetaEntry = {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
};

type PageMetaDoc = PageMetaEntry & { _id: PageMetaKey };

export type BlogRecord = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  content: string;
  coverImage: string;
  published: boolean;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  createdAt: string;
  updatedAt: string;
};

type BlogDoc = Omit<BlogRecord, "id"> & { _id: ObjectId };

type AdminDoc = { _id: "admin"; username: string; passwordHash: string };

function toBlogRecord(doc: BlogDoc): BlogRecord {
  const { _id, ...rest } = doc;
  return { id: _id.toString(), ...rest };
}

const SEED_META: Record<PageMetaKey, PageMetaEntry> = {
  global: {
    title: `${siteConfig.firmName} | Advocate Tanmay Bhardwaj, Jaipur`,
    description:
      "Bhardwaj Legal Associates, led by Advocate Tanmay Bhardwaj, provides strategic legal advisory, contract drafting, deed preparation, corporate advisory, compliance, and dispute resolution services in Jaipur, Rajasthan.",
    keywords:
      "Bhardwaj Legal Associates, Advocate Tanmay Bhardwaj, lawyer Jaipur, contract drafting Jaipur, civil litigation Jaipur, property lawyer Rajasthan",
    ogTitle: `${siteConfig.firmName} | Advocate Tanmay Bhardwaj`,
    ogDescription:
      "Strategic legal advisory, contract drafting, deed preparation, corporate advisory, and dispute resolution in Jaipur, Rajasthan.",
    ogImage: "/og-image.svg",
  },
  "/": {
    title: "Home",
    description:
      "Bhardwaj Legal Associates, led by Advocate Tanmay Bhardwaj, offers strategic legal advisory, contract drafting, deed preparation, corporate advisory, compliance, and dispute resolution in Jaipur, Rajasthan.",
    keywords: "advocate Jaipur, legal advisory Jaipur, contract drafting, civil litigation",
    ogTitle: `Home | ${siteConfig.firmName}`,
    ogDescription:
      "Strategic legal advisory, contract drafting, deed preparation, corporate advisory, and dispute resolution in Jaipur, Rajasthan.",
    ogImage: "/og-image.svg",
  },
  "/contact": {
    title: "Reach Us",
    description:
      "Contact Bhardwaj Legal Associates in Jaipur, Rajasthan. Speak with Advocate Tanmay Bhardwaj about contract drafting, deeds, corporate advisory, and dispute resolution.",
    keywords: "contact advocate Jaipur, legal consultation Jaipur",
    ogTitle: `Reach Us | ${siteConfig.firmName}`,
    ogDescription:
      "Contact Bhardwaj Legal Associates in Jaipur, Rajasthan for a legal consultation.",
    ogImage: "/og-image.svg",
  },
  "/blog": {
    title: "Legal Insights & Blog",
    description:
      "Articles and legal insights from Advocate Tanmay Bhardwaj on contract drafting, property law, employment law, dispute resolution, and legal documentation.",
    keywords: "legal blog India, contract law articles, property law articles",
    ogTitle: `Legal Insights & Blog | ${siteConfig.firmName}`,
    ogDescription:
      "Articles and legal insights from Advocate Tanmay Bhardwaj on contract drafting, property law, employment law, and dispute resolution.",
    ogImage: "/og-image.svg",
  },
};

const SEED_BLOGS = [
  {
    slug: "why-every-business-needs-a-well-drafted-nda",
    title: "Why Every Business Needs a Well-Drafted NDA",
    excerpt:
      "A Non-Disclosure Agreement is often the first line of defence for confidential business information. Here is what makes an NDA truly enforceable.",
    category: "Contract Drafting",
    date: "2026-06-02",
    readTime: "5 min read",
    content: [
      "Confidential information — client lists, pricing models, product roadmaps, source code, or financial data — is frequently a business's most valuable asset. Yet many founders and businesses rely on template NDAs downloaded from the internet, without appreciating what makes such an agreement enforceable in an Indian court.",
      "A Non-Disclosure Agreement (NDA) should clearly define what qualifies as 'Confidential Information', carve out standard exclusions (information already in the public domain, independently developed information, or information required to be disclosed by law), and specify the duration for which the obligation of confidentiality survives — often extending beyond the term of the underlying business relationship.",
      "Equally important are the remedies available on breach. A well-drafted NDA will specify whether the aggrieved party is entitled to injunctive relief, liquidated damages, or both, and will identify the appropriate forum and governing law for dispute resolution. Vague or one-sided NDAs often fail precisely at the moment they are needed most — during litigation.",
      "For startups engaging with vendors, freelancers, or prospective investors, a mutual NDA (as opposed to a unilateral one) is usually more appropriate and signals professionalism during negotiations.",
      "At Bhardwaj Legal Associates, we draft NDAs that are specific to the nature of the disclosure, the industry, and the commercial relationship — rather than relying on boilerplate language that offers little real protection.",
    ].join("\n\n"),
  },
  {
    slug: "sale-deed-vs-sale-agreement",
    title: "Sale Deed vs Sale Agreement: Key Differences You Should Know",
    excerpt:
      "Buyers and sellers often confuse a Sale Agreement with a Sale Deed. Understanding the distinction can prevent costly disputes in property transactions.",
    category: "Property & Real Estate",
    date: "2026-05-18",
    readTime: "4 min read",
    content: [
      "In property transactions, a Sale Agreement and a Sale Deed serve distinct legal purposes, and conflating the two is one of the most common — and costly — mistakes made by buyers and sellers alike.",
      "A Sale Agreement (or Agreement to Sell) is a promise to transfer ownership on the fulfilment of certain conditions, typically payment of the balance consideration. It does not, by itself, transfer title or ownership. A Sale Deed, on the other hand, is the actual legal instrument that conveys ownership from the seller to the buyer, and must be registered under the Registration Act, 1908 to be legally valid.",
      "Disputes frequently arise when a buyer, relying only on a Sale Agreement and possession, assumes they hold clear title. Courts have repeatedly held that an unregistered document purporting to transfer immovable property valued above the statutory threshold does not confer valid title.",
      "Before executing either document, we recommend a thorough title due diligence exercise — verifying the chain of title, checking for encumbrances, confirming RERA compliance where applicable, and ensuring statutory dues (property tax, society charges) are cleared.",
      "Our practice regularly assists clients with drafting Sale Agreements, conducting due diligence, and preparing registrable Sale Deeds, Conveyance Deeds, and related documentation to ensure the transaction is legally sound from the outset.",
    ].join("\n\n"),
  },
  {
    slug: "drafting-enforceable-employment-agreements",
    title: "A Guide to Drafting Enforceable Employment Agreements",
    excerpt:
      "From probation clauses to non-compete restrictions, a well-structured employment agreement protects both employer and employee. Here's what to get right.",
    category: "Labour & Employment",
    date: "2026-04-27",
    readTime: "6 min read",
    content: [
      "Employment agreements frequently receive less drafting attention than commercial contracts, despite governing one of a business's most important relationships. A poorly drafted employment agreement can expose an employer to disputes over termination, confidentiality breaches, or misuse of intellectual property.",
      "Key clauses that require careful drafting include probation and confirmation terms, notice period and termination provisions, confidentiality and non-disclosure obligations, intellectual property assignment (particularly for roles involving creative or technical output), and restrictive covenants such as non-compete and non-solicitation clauses.",
      "It is worth noting that under Indian law, post-employment non-compete clauses are generally viewed as being in restraint of trade under Section 27 of the Indian Contract Act, 1872, and are often unenforceable beyond the term of employment unless narrowly tailored to protect legitimate business interests such as trade secrets.",
      "Employers should also ensure employment agreements align with applicable state Shops & Establishments Act provisions, and that policies referenced in the agreement (POSH policy, leave policy, code of conduct) are actually in place and consistently applied.",
      "We assist businesses of all sizes — from early-stage startups to established organizations — in drafting employment agreements, HR policies, and consultancy agreements that are both protective and compliant.",
    ].join("\n\n"),
  },
  {
    slug: "power-of-attorney-general-vs-special",
    title: "Understanding Power of Attorney: General vs Special",
    excerpt:
      "A Power of Attorney is a powerful legal instrument — and one that is frequently misused when the distinction between 'General' and 'Special' is not properly understood.",
    category: "Legal Documentation",
    date: "2026-04-05",
    readTime: "4 min read",
    content: [
      "A Power of Attorney (PoA) is a legal document by which one person (the principal) authorises another (the agent or attorney) to act on their behalf. The scope of that authority depends on whether the PoA is General or Special.",
      "A General Power of Attorney (GPA) confers broad authority to act across a range of matters — managing property, operating bank accounts, representing the principal before authorities — and is typically used when the principal is unavailable for an extended period, such as while residing abroad.",
      "A Special Power of Attorney (SPA), by contrast, is limited to a specific transaction or purpose — for instance, executing a particular sale deed, appearing in a specific case, or collecting a particular payment. Because its scope is narrow, an SPA carries lower risk of misuse.",
      "It bears emphasis that a GPA does not, by itself, transfer ownership of immovable property. Following the Supreme Court's ruling in Suraj Lamp & Industries v. State of Haryana, 'GPA sales' — i.e., treating a Power of Attorney as a substitute for a registered Sale Deed — are not recognised as valid transfers of title.",
      "Whether you require a GPA for NRI property management or an SPA for a one-time transaction, precise drafting of the scope of authority, its duration, and revocability is essential to avoid future disputes.",
    ].join("\n\n"),
  },
  {
    slug: "arbitration-vs-litigation",
    title: "Arbitration vs Litigation: Choosing the Right Dispute Resolution Path",
    excerpt:
      "Not every commercial dispute needs to go to court. Understanding when arbitration is the better route can save time, cost, and business relationships.",
    category: "Dispute Resolution",
    date: "2026-03-14",
    readTime: "5 min read",
    content: [
      "When a commercial dispute arises, parties often default to litigation without considering whether arbitration — or another form of Alternative Dispute Resolution (ADR) — may better serve their interests.",
      "Arbitration, governed in India by the Arbitration and Conciliation Act, 1996, offers several advantages for commercial disputes: a private forum, the ability to select an arbitrator with relevant subject-matter expertise, relatively faster resolution, and an award that is enforceable in the same manner as a civil court decree.",
      "However, arbitration is not always the superior choice. Where interim relief needs to be sought urgently, where third parties who are not signatories to the arbitration agreement are involved, or where the dispute concerns questions of public law, civil courts may remain the appropriate forum.",
      "The starting point is always the underlying contract. A well-drafted arbitration clause specifies the seat and venue of arbitration, the number and mode of appointment of arbitrators, the language of proceedings, and the applicable procedural rules — ambiguity here is one of the most common sources of satellite litigation before the arbitration even begins.",
      "Our practice advises clients on structuring dispute resolution clauses at the contract-drafting stage, and represents clients in arbitration proceedings, conciliation, and civil litigation where court intervention becomes necessary.",
    ].join("\n\n"),
  },
];

let seeded: Promise<void> | null = null;

function ensureSeeded(): Promise<void> {
  if (!seeded) seeded = seedIfEmpty();
  return seeded;
}

async function seedIfEmpty() {
  const db = await getDb();

  const metaCount = await db.collection("pagesMeta").countDocuments();
  if (metaCount === 0) {
    await db.collection<PageMetaDoc>("pagesMeta").insertMany(
      (Object.keys(SEED_META) as PageMetaKey[]).map((key) => ({
        _id: key,
        ...SEED_META[key],
      }))
    );
  }

  const blogCount = await db.collection("blogs").countDocuments();
  if (blogCount === 0) {
    const now = new Date().toISOString();
    await db.collection("blogs").insertMany(
      SEED_BLOGS.map((b) => ({
        ...b,
        coverImage: "",
        metaTitle: b.title,
        metaDescription: b.excerpt,
        ogImage: "/og-image.svg",
        published: true,
        createdAt: now,
        updatedAt: now,
      }))
    );
  }

  const adminCount = await db.collection("admin").countDocuments();
  if (adminCount === 0) {
    const username = process.env.ADMIN_USERNAME || "admin";
    const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
    await db.collection<AdminDoc>("admin").insertOne({
      _id: "admin",
      username,
      passwordHash: bcrypt.hashSync(password, 10),
    });
  }
}

// ---------- Page meta ----------

/**
 * The public site (home/contact/blog, including the root layout's global
 * meta) must keep rendering even if MongoDB is unreachable or misconfigured
 * — so reads fall back to these defaults instead of crashing the page.
 * Writes (setPageMeta, createBlog, etc.) intentionally still throw, since
 * there's nothing sensible to fall back to for an admin action.
 */
export async function getPageMeta(key: PageMetaKey): Promise<PageMetaEntry> {
  try {
    await ensureSeeded();
    const db = await getDb();
    const doc = await db.collection<PageMetaDoc>("pagesMeta").findOne({ _id: key });
    if (!doc) return SEED_META[key];
    const { _id, ...entry } = doc;
    return entry;
  } catch (err) {
    console.error(`[db] getPageMeta("${key}") failed, using defaults:`, err);
    return SEED_META[key];
  }
}

export async function getAllPageMeta(): Promise<Record<PageMetaKey, PageMetaEntry>> {
  try {
    await ensureSeeded();
    const db = await getDb();
    const docs = await db.collection<PageMetaDoc>("pagesMeta").find().toArray();
    const result = { ...SEED_META };
    for (const doc of docs) {
      const { _id, ...entry } = doc;
      result[_id] = entry;
    }
    return result;
  } catch (err) {
    console.error("[db] getAllPageMeta failed, using defaults:", err);
    return { ...SEED_META };
  }
}

export async function setPageMeta(key: PageMetaKey, entry: PageMetaEntry) {
  await ensureSeeded();
  const db = await getDb();
  await db
    .collection<PageMetaDoc>("pagesMeta")
    .updateOne({ _id: key }, { $set: entry }, { upsert: true });
}

// ---------- Blogs ----------

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function listBlogs(
  opts: { includeUnpublished?: boolean } = {}
): Promise<BlogRecord[]> {
  try {
    await ensureSeeded();
    const db = await getDb();
    const filter = opts.includeUnpublished ? {} : { published: true };
    const docs = await db
      .collection<BlogDoc>("blogs")
      .find(filter)
      .sort({ date: -1 })
      .toArray();
    return docs.map(toBlogRecord);
  } catch (err) {
    console.error("[db] listBlogs failed, returning empty list:", err);
    return [];
  }
}

export async function getBlogBySlug(
  slug: string,
  opts: { includeUnpublished?: boolean } = {}
): Promise<BlogRecord | undefined> {
  try {
    await ensureSeeded();
    const db = await getDb();
    const doc = await db.collection<BlogDoc>("blogs").findOne({ slug });
    if (!doc) return undefined;
    if (!opts.includeUnpublished && !doc.published) return undefined;
    return toBlogRecord(doc);
  } catch (err) {
    console.error(`[db] getBlogBySlug("${slug}") failed:`, err);
    return undefined;
  }
}

export async function getBlogById(id: string): Promise<BlogRecord | undefined> {
  await ensureSeeded();
  if (!ObjectId.isValid(id)) return undefined;
  const db = await getDb();
  const doc = await db.collection<BlogDoc>("blogs").findOne({ _id: new ObjectId(id) });
  return doc ? toBlogRecord(doc) : undefined;
}

export type BlogInput = {
  title: string;
  slug?: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  content: string;
  coverImage: string;
  published: boolean;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
};

async function uniqueSlug(db: Awaited<ReturnType<typeof getDb>>, base: string, excludeId?: ObjectId) {
  let slug = base;
  let n = 2;
  while (
    await db
      .collection<BlogDoc>("blogs")
      .findOne({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })
  ) {
    slug = `${base}-${n}`;
    n += 1;
  }
  return slug;
}

export async function createBlog(input: BlogInput): Promise<BlogRecord> {
  await ensureSeeded();
  const db = await getDb();
  const slug = await uniqueSlug(db, slugify(input.slug || input.title));

  const now = new Date().toISOString();
  const doc: Omit<BlogDoc, "_id"> = {
    slug,
    title: input.title,
    excerpt: input.excerpt,
    category: input.category,
    date: input.date,
    readTime: input.readTime,
    content: input.content,
    coverImage: input.coverImage,
    published: input.published,
    metaTitle: input.metaTitle || input.title,
    metaDescription: input.metaDescription || input.excerpt,
    ogImage: input.ogImage,
    createdAt: now,
    updatedAt: now,
  };

  const result = await db.collection<Omit<BlogDoc, "_id">>("blogs").insertOne(doc);
  return { id: result.insertedId.toString(), ...doc };
}

export async function updateBlog(
  id: string,
  input: BlogInput
): Promise<BlogRecord | undefined> {
  await ensureSeeded();
  if (!ObjectId.isValid(id)) return undefined;
  const db = await getDb();
  const _id = new ObjectId(id);
  const existing = await db.collection<BlogDoc>("blogs").findOne({ _id });
  if (!existing) return undefined;

  const desiredSlug = slugify(input.slug || input.title);
  const slug =
    desiredSlug === existing.slug ? existing.slug : await uniqueSlug(db, desiredSlug, _id);

  const update = {
    title: input.title,
    slug,
    excerpt: input.excerpt,
    category: input.category,
    date: input.date,
    readTime: input.readTime,
    content: input.content,
    coverImage: input.coverImage,
    published: input.published,
    metaTitle: input.metaTitle || input.title,
    metaDescription: input.metaDescription || input.excerpt,
    ogImage: input.ogImage,
    updatedAt: new Date().toISOString(),
  };

  await db.collection<BlogDoc>("blogs").updateOne({ _id }, { $set: update });
  return { id, createdAt: existing.createdAt, ...update };
}

export async function deleteBlog(id: string): Promise<boolean> {
  await ensureSeeded();
  if (!ObjectId.isValid(id)) return false;
  const db = await getDb();
  const result = await db.collection("blogs").deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount > 0;
}

// ---------- Admin ----------

export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  await ensureSeeded();
  const db = await getDb();
  const admin = await db.collection<AdminDoc>("admin").findOne({ _id: "admin" });
  if (!admin || admin.username !== username) return false;
  return bcrypt.compareSync(password, admin.passwordHash);
}

export async function updateAdminPassword(username: string, newPassword: string) {
  await ensureSeeded();
  const db = await getDb();
  await db
    .collection<AdminDoc>("admin")
    .updateOne(
      { _id: "admin", username },
      { $set: { passwordHash: bcrypt.hashSync(newPassword, 10) } }
    );
}

export async function getAdminUsername(): Promise<string> {
  await ensureSeeded();
  const db = await getDb();
  const admin = await db.collection<AdminDoc>("admin").findOne({ _id: "admin" });
  return admin?.username || process.env.ADMIN_USERNAME || "admin";
}
