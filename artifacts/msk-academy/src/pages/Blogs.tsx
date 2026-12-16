import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowDownRight, ArrowLeft, ArrowRight, BookOpen, Clock3, MoveUpRight } from "lucide-react";
import { motion } from "framer-motion";
import SEO from "@/components/SEO";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { BLOGS, BlogArticle, BlogBlock } from "@/data/blogs";

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const sectionId = (blog: BlogArticle, heading: string) => `${blog.slug}-${slugify(heading)}`;
const subheadingId = (blog: BlogArticle, parent: string, heading: string) =>
  `${sectionId(blog, parent)}-${slugify(heading)}`;

interface OutlineItem {
  id: string;
  label: string;
  depth: 0 | 1;
}

function getOutline(blog: BlogArticle): OutlineItem[] {
  return [
    { id: `${blog.slug}-title`, label: blog.articleTitle, depth: 0 as const },
    ...blog.sections.flatMap((section) => [
    { id: sectionId(blog, section.heading), label: section.heading, depth: 0 as const },
    ...section.blocks.flatMap((block) => block.type === "subsection"
      ? [{ id: subheadingId(blog, section.heading, block.heading), label: block.heading, depth: 1 as const }]
      : []),
    ]),
  ];
}

function countWords(blocks: BlogBlock[]): number {
  return blocks.reduce((total, block) => {
    if (block.type === "paragraph") return total + block.text.split(/\s+/).length;
    if (block.type === "list") return total + block.items.join(" ").split(/\s+/).length;
    return total + block.heading.split(/\s+/).length + countWords(block.blocks);
  }, 0);
}

function minutesToRead(blog: BlogArticle): number {
  const total = countWords(blog.intro) + blog.sections.reduce((sum, section) => sum + countWords(section.blocks), 0);
  return Math.max(1, Math.ceil(total / 220));
}

function ContentBlock({ block, blog, sectionHeading }: { block: BlogBlock; blog: BlogArticle; sectionHeading: string }) {
  if (block.type === "paragraph") {
    return <p className="blog-reader-paragraph">{block.text}</p>;
  }
  if (block.type === "list") {
    return (
      <ul className="blog-reader-list">
        {block.items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
      </ul>
    );
  }
  const id = subheadingId(blog, sectionHeading, block.heading);
  return (
    <div className="blog-reader-subsection" id={id}>
      <h3>{block.heading}</h3>
      <div className="blog-reader-subsection-copy">
        {block.blocks.map((child, index) => <ContentBlock key={`${id}-${index}`} block={child} blog={blog} sectionHeading={sectionHeading} />)}
      </div>
    </div>
  );
}

function BlogReader({ blog, onChooseBlog }: { blog: BlogArticle; onChooseBlog: (slug: string) => void }) {
  const scrollRef = useRef<HTMLElement>(null);
  const [activeHeading, setActiveHeading] = useState("");
  const outline = useMemo(() => getOutline(blog), [blog]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    root.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setActiveHeading(outline[0]?.id ?? "");

    const targets = outline.map((item) => root.querySelector<HTMLElement>(`#${CSS.escape(item.id)}`)).filter((node): node is HTMLElement => Boolean(node));
    if (!targets.length) return;

    const observer = new IntersectionObserver(() => {
      const rootTop = root.getBoundingClientRect().top;
      const current = targets.filter((target) => target.getBoundingClientRect().top <= rootTop + 170 && target.getBoundingClientRect().bottom > rootTop + 20).at(-1);
      if (current) setActiveHeading(current.id);
      else if (root.scrollTop < 80) setActiveHeading(targets[0].id);
    }, { root, rootMargin: "-8% 0px -72% 0px", threshold: [0, 1] });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [blog.slug, outline]);

  const renderIntro = blog.intro.map((block, index) => <ContentBlock key={`intro-${index}`} block={block} blog={blog} sectionHeading={blog.articleTitle} />);

  return (
    <motion.div
      key={blog.slug}
      className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)_auto] overflow-hidden lg:grid-rows-1 lg:grid-cols-[minmax(0,1fr)_300px]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <main ref={scrollRef} className="blog-reader-scroll min-h-0 overflow-y-auto overscroll-contain px-6 pb-14 pt-8 sm:px-10 lg:px-16" aria-label={`${blog.articleTitle} article`}>
        <article className="mx-auto max-w-[760px]">
          <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-[10px] font-bold uppercase tracking-[0.24em] text-white/45">
            <span className="inline-flex items-center gap-2 text-[var(--color-gold-primary)]"><BookOpen className="h-3.5 w-3.5" /> Arena Journal</span>
            <span className="inline-flex items-center gap-2"><Clock3 className="h-3.5 w-3.5" /> {minutesToRead(blog)} min read</span>
          </div>
          <h1 id={`${blog.slug}-title`} className="font-heading text-3xl font-black uppercase leading-[1.3] tracking-wide text-white sm:text-4xl lg:text-5xl">{blog.articleTitle}</h1>
          <div className="my-8 h-px w-20 bg-[var(--color-gold-primary)]" />
          <div className="blog-reader-copy">{renderIntro}</div>

          {blog.sections.map((section) => {
            const id = sectionId(blog, section.heading);
            return (
              <section key={id} id={id} className="blog-reader-section scroll-mt-8">
                <h2>{section.heading}</h2>
                <div className="blog-reader-copy">
                  {section.blocks.map((block, index) => <ContentBlock key={`${id}-${index}`} block={block} blog={blog} sectionHeading={section.heading} />)}
                </div>
              </section>
            );
          })}

          <div className="mt-16 border-t border-white/10 pt-10">
            <div className="mb-6 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-gold-primary)]">
              <span className="h-px w-8 bg-[var(--color-gold-primary)]" /> Keep Exploring
            </div>
            <h2 className="mb-6 font-heading text-2xl font-black uppercase tracking-wide text-white">Related <span className="text-[var(--color-gold-primary)]">Reads</span></h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {BLOGS.filter((item) => item.slug !== blog.slug).map((item) => (
                <button key={item.slug} type="button" onClick={() => onChooseBlog(item.slug)} className="group flex min-h-24 items-start justify-between gap-4 border border-white/10 bg-white/[0.025] p-5 text-left transition duration-300 hover:border-[var(--color-gold-primary)]/50 hover:bg-white/[0.045]">
                  <span>
                    <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">{minutesToRead(item)} min read</span>
                    <span className="font-heading text-sm font-bold uppercase leading-snug tracking-wide text-white/80 transition group-hover:text-white">{item.title}</span>
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-[var(--color-gold-primary)] transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </div>
        </article>
      </main>

      <aside className="blog-reader-outline hidden min-h-0 border-l border-white/10 bg-white/[0.015] lg:flex lg:flex-col" aria-label="Article headings">
        <div className="border-b border-white/10 px-7 py-7">
          <span className="mb-2 block text-[9px] font-black uppercase tracking-[0.28em] text-[var(--color-gold-primary)]">In this article</span>
          <p className="text-xs leading-relaxed text-white/45">Follow the sections as you read.</p>
        </div>
        <nav className="blog-outline-scroll min-h-0 flex-1 overflow-y-auto px-5 py-5" aria-label="Table of contents">
          <div className="relative space-y-1 border-l border-white/10 pl-4">
            {outline.map((item) => {
              const active = item.id === activeHeading;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "location" : undefined}
                  onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                  className={`relative block w-full py-2.5 text-left text-[11px] leading-relaxed transition-colors ${item.depth ? "pl-4" : "pl-1"} ${active ? "text-[var(--color-gold-primary)]" : "text-white/45 hover:text-white/80"}`}
                >
                  {active && <motion.span layoutId="blog-outline-marker" className="absolute -left-[17px] top-2 bottom-2 w-[2px] rounded-full bg-[var(--color-gold-primary)]" transition={{ type: "spring", stiffness: 360, damping: 32 }} />}
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
        <div className="border-t border-white/10 p-6">
          <Link to="/blogs" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/45 transition hover:text-[var(--color-gold-primary)]">
            <ArrowLeft className="h-3.5 w-3.5" /> All articles
          </Link>
        </div>
      </aside>

      <details className="blog-mobile-outline border-t border-white/10 bg-[#101010] lg:hidden">
        <summary className="cursor-pointer px-6 py-4 text-[10px] font-black uppercase tracking-[0.22em] text-[var(--color-gold-primary)]">In this article <ArrowDownRight className="ml-2 inline h-3.5 w-3.5" /></summary>
        <nav className="max-h-48 overflow-y-auto border-t border-white/10 px-6 py-3" aria-label="Table of contents">
          {outline.map((item) => <button key={item.id} type="button" onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" })} className={`block w-full py-2 text-left text-xs ${item.depth ? "pl-4" : "font-semibold"} ${item.id === activeHeading ? "text-[var(--color-gold-primary)]" : "text-white/55"}`}>{item.label}</button>)}
        </nav>
      </details>
    </motion.div>
  );
}

export default function Blogs() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const activeBlog = BLOGS.find((blog) => blog.slug === slug);

  useEffect(() => {
    if (slug && !activeBlog) navigate("/blogs", { replace: true });
  }, [slug, activeBlog, navigate]);

  const openBlog = (nextSlug: string) => navigate(`/blogs/${nextSlug}`);
  const closeReader = (open: boolean) => {
    if (!open && activeBlog) navigate("/blogs");
  };

  const keywords = activeBlog
    ? [activeBlog.primaryKeyword, ...activeBlog.secondaryKeywords].join(", ")
    : "Zenithh Sports Arena blogs, sports in Hyderabad, Miyapur sports arena, cricket, badminton, volleyball, pickleball";

  return (
    <div className="blogs-page min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <SEO
        title={activeBlog?.metaTitle ?? "Sports & Arena Journal | Zenithh Sports Arena"}
        description={activeBlog?.metaDescription ?? "Read the Zenithh Sports Arena journal for stories about sports, fitness and playing near Miyapur, Hyderabad."}
        keywords={keywords}
        canonical={`https://www.zenithh.com${activeBlog ? `/blogs/${activeBlog.slug}` : "/blogs"}`}
        image={activeBlog?.image}
        type={activeBlog ? "article" : "website"}
      />

      <section className="relative flex min-h-screen min-h-[100svh] items-center justify-center overflow-hidden bg-grain pt-24 pb-12">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/blogs-page-hero-bg.webp"
            alt=""
            className="w-full h-full object-cover object-top"
            style={{ filter: 'brightness(var(--hero-brightness))' }}
          />
          <div className="absolute inset-0 hero-contrast-scrim" />
          <div className="absolute inset-0 hero-bottom-fade" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.span initial={{ opacity: 0, translateY: "10px" }} animate={{ opacity: 1, translateY: 0 }} className="text-[var(--color-gold-primary)] font-bold tracking-[0.5em] uppercase text-[10px] block mb-6">
            STORIES · GUIDES · ARENA LIFE
          </motion.span>
          <motion.h1 initial={{ opacity: 0, translateY: "20px" }} animate={{ opacity: 1, translateY: 0 }} transition={{ delay: 0.1 }} className="mb-6 text-4xl font-black uppercase leading-[1.08] tracking-widest text-white md:text-5xl">
            <span className="block sm:inline">THE</span>
            <span className="mt-3 block sm:mt-0 sm:ml-4 sm:inline text-[var(--color-gold-primary)] italic">JOURNAL</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, translateY: "20px" }} animate={{ opacity: 1, translateY: 0 }} transition={{ delay: 0.2 }} className="text-white/80 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Explore the sports, people and places that bring the Zenithh Sports Arena community together.
          </motion.p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link to="/sports" className="btn-primary min-h-11 justify-center text-center">EXPLORE SPORTS</Link>
            <Link to="/contact" className="btn-secondary min-h-11 justify-center text-center">CONTACT THE ARENA</Link>
          </div>
        </div>
      </section>

      <section id="blogs-listing" className="blogs-listing-section px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="mb-3 block text-[9px] font-black uppercase tracking-[0.3em] text-[var(--color-gold-primary)]">From the arena</span>
              <h2 className="font-heading text-2xl font-black uppercase tracking-wider text-white sm:text-3xl">Latest <span className="text-white/45">Stories</span></h2>
            </div>
            <p className="max-w-md text-xs leading-6 text-white/40">Open a story to read it alongside its live section guide. Your place in the reader stays open as you choose another.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {BLOGS.map((blog, index) => (
              <Link key={blog.slug} to={`/blogs/${blog.slug}`} className="blog-card group flex h-full flex-col overflow-hidden border border-white/10 bg-[#101010] transition duration-500 hover:-translate-y-1 hover:border-[var(--color-gold-primary)]/45 hover:shadow-[0_24px_70px_rgba(0,0,0,0.4)]">
                <div className="relative aspect-[1.58] overflow-hidden bg-[#151515]">
                  <img src={blog.image} alt="" loading={index === 0 ? "eager" : "lazy"} className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/20" />
                  <span className="absolute left-5 top-5 border border-white/20 bg-black/50 px-3 py-2 text-[9px] font-black uppercase tracking-[0.22em] text-white/75 backdrop-blur-sm">Field note {String(index + 1).padStart(2, "0")}</span>
                  <span className="absolute bottom-5 left-5 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[var(--color-gold-primary)]"><Clock3 className="h-3 w-3" /> {minutesToRead(blog)} min read</span>
                  <MoveUpRight className="absolute bottom-5 right-5 h-5 w-5 text-white/80 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-gold-primary)]" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-heading text-xl font-black uppercase leading-snug tracking-wide text-white transition-colors group-hover:text-[var(--color-gold-primary)] sm:text-2xl">{blog.title}</h3>
                  <p className="mt-4 line-clamp-3 text-sm font-light leading-7 text-white/50">{blog.intro.find((block) => block.type === "paragraph")?.type === "paragraph" ? blog.intro.find((block) => block.type === "paragraph")?.text : ""}</p>
                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-[9px] font-black uppercase tracking-[0.22em]">
                    <span className="text-white/45">Read story</span>
                    <span className="inline-flex items-center gap-2 text-[var(--color-gold-primary)]">Open reader <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="blogs-cta-section border-y border-white/10 bg-[#101010] px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="mb-3 block text-[9px] font-black uppercase tracking-[0.3em] text-[var(--color-gold-primary)]">Your next session</span>
            <h2 className="font-heading text-2xl font-black uppercase tracking-wider text-white sm:text-3xl">Take it <span className="text-[var(--color-gold-primary)]">to the arena</span></h2>
          </div>
          <Link to="/sports" className="btn-primary inline-flex items-center gap-3">Explore sports <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <Dialog open={Boolean(activeBlog)} onOpenChange={closeReader}>
        <DialogContent className="blog-reader-dialog !flex h-[min(92dvh,980px)] max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[1440px] !flex-col gap-0 overflow-hidden rounded-none border border-white/15 bg-[#0b0b0b] p-0 shadow-[0_30px_120px_rgba(0,0,0,0.7)] sm:w-[calc(100vw-48px)] sm:rounded-sm [&>button]:right-4 [&>button]:top-3 [&>button]:z-20 [&>button]:flex [&>button]:h-10 [&>button]:w-10 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:border [&>button]:border-[var(--color-gold-primary)]/50 [&>button]:bg-black/70 [&>button]:text-[var(--color-gold-primary)] [&>button]:opacity-100 [&>button]:transition [&>button]:hover:bg-[var(--color-gold-primary)] [&>button]:hover:text-black [&>button>svg]:h-4 [&>button>svg]:w-4">
          <div className="blog-reader-topbar relative flex h-[62px] flex-shrink-0 items-center justify-between border-b border-white/10 px-5 pr-16 sm:px-8 sm:pr-20">
            <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.25em] text-white/60"><BookOpen className="h-4 w-4 text-[var(--color-gold-primary)]" /> Zenithh Journal <span className="text-white/20">/</span> Read</div>
            {activeBlog && <span className="hidden text-[9px] font-bold uppercase tracking-[0.18em] text-white/35 sm:block">{minutesToRead(activeBlog)} min read</span>}
            <DialogTitle className="sr-only">{activeBlog?.articleTitle ?? "Zenithh blog reader"}</DialogTitle>
            <DialogDescription className="sr-only">Read the full article and use the side outline to move between sections.</DialogDescription>
          </div>
          {activeBlog && <BlogReader key={activeBlog.slug} blog={activeBlog} onChooseBlog={openBlog} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
