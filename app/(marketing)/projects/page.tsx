
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  X,
  MapPin,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  SlidersHorizontal,
  FolderOpen,
} from "lucide-react";
import { PageHeader } from "@/components/site/animated";

/* -------------------------------------------------------
   PROJECT DATA
   Add new projects here. The layout and pagination update
   automatically as the project list grows.
------------------------------------------------------- */

const projects = [
  {
    id: "al-bayt",
    name: "Al Bayt Stadium",
    subtitle: "FIFA World Cup 2022 Opening Venue",
    image: "/images/al-bayt.jpg",
    category: "Sports & Infrastructure",
    group: "Sports",
    location: "Al Khor, Qatar",
    description:
      "A landmark sporting destination that hosted the opening ceremony of the FIFA World Cup Qatar 2022.",
    client: "Project delivery partner",
  },
  {
    id: "lusail",
    name: "CP-5B & CP-3 Lusail City",
    subtitle: "Samsung C&T",
    image: "/images/lusail.jpg",
    category: "Urban Development",
    group: "Urban Development",
    location: "Lusail, Qatar",
    description:
      "Part of the major infrastructure and development works supporting the growth of Lusail City.",
    client: "Samsung C&T",
  },
  {
    id: "metro",
    name: "Doha Metro Major Stations",
    subtitle: "Metro Infrastructure",
    image: "/images/metro.jpg",
    category: "Transport Infrastructure",
    group: "Transport",
    location: "Doha, Qatar",
    description:
      "Work associated with key stations within Doha's modern public transportation network.",
    client: "Project delivery partner",
  },
  {
    id: "bustan",
    name: "Al Bustan Street South",
    subtitle: "Hyundai E&C",
    image: "/images/al-bayt.jpg",
    category: "Roads & Infrastructure",
    group: "Transport",
    location: "Doha, Qatar",
    description:
      "Infrastructure development works supporting road connectivity and urban mobility.",
    client: "Hyundai E&C",
  },
  {
    id: "goldline",
    name: "QIRP Goldline Underground",
    subtitle: "ALYSJ JV",
    image: "/images/metro.jpg",
    category: "Rail & Underground",
    group: "Transport",
    location: "Doha, Qatar",
    description:
      "Underground rail infrastructure works associated with Doha's Gold Line development.",
    client: "ALYSJ JV",
  },
] as const;

type Project = (typeof projects)[number];

const PROJECTS_PER_PAGE = 9;

const formatNumber = (number: number) =>
  String(number).padStart(2, "0");

const isReferenceImage = (project: Project) =>
  project.id === "bustan" || project.id === "goldline";

const projectAlt = (project: Project) =>
  isReferenceImage(project)
    ? `Reference photograph for ${project.name}`
    : project.name;

/* -------------------------------------------------------
   MAIN PAGE
------------------------------------------------------- */

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(projects.map((project) => project.group))),
    ],
    []
  );

  /* Search and category filtering */
  const filteredProjects = useMemo(() => {
    const term = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" ||
        project.group === activeCategory;

      const searchableText = [
        project.name,
        project.subtitle,
        project.category,
        project.group,
        project.location,
        project.description,
        project.client,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !term || searchableText.includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  /* Pagination */
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * PROJECTS_PER_PAGE;

  const visibleProjects = filteredProjects.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE
  );

  const firstResult =
    filteredProjects.length === 0 ? 0 : startIndex + 1;

  const lastResult = Math.min(
    startIndex + PROJECTS_PER_PAGE,
    filteredProjects.length
  );

  function updateSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  function updateCategory(category: string) {
    setActiveCategory(category);
    setCurrentPage(1);
  }

  function openProject(
    project: Project,
    trigger: HTMLButtonElement
  ) {
    triggerRef.current = trigger;
    setSelectedProject(project);
  }

  function closeProject() {
    setSelectedProject(null);

    requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true });
      triggerRef.current = null;
    });
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  return (
    <main className="bg-[#F5F2EC] text-[#101914]">
      <PageHeader
        title="Our Projects"
        subtitle="A portfolio of projects shaped by expertise, commitment and the people behind every delivery."
        breadcrumb="Projects"
        bgImage="/videos/Projects.mp4"
      />

      {/* -------------------------------------------------
          PROJECT DIRECTORY
      ------------------------------------------------- */}

      <section
        id="selected-work"
        aria-labelledby="projects-heading"
        className="py-14 sm:py-20 lg:py-24"
      >
        <div className="container-pigeon">

          {/* Heading */}
          <div className="mb-9 flex flex-col gap-5 border-b border-[#101914]/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
                <span className="h-px w-8 bg-[#8A1538]" />
                Our portfolio
              </p>

              <h2
                id="projects-heading"
                className="font-display text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.05em]"
              >
                Projects that make{" "}
                <span className="text-[#8A1538]">
                  an impact.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#101914]/65 sm:text-base">
                Explore the projects, partnerships and
                developments that reflect our experience
                across different industries.
              </p>
            </div>

            <div className="flex items-center gap-3 lg:pb-1">
              <div className="flex h-11 w-11 items-center justify-center bg-[#8A1538]/10 text-[#8A1538]">
                <FolderOpen size={20} strokeWidth={1.5} />
              </div>

              <div>
                <p className="font-display text-2xl font-medium leading-none tabular-nums">
                  {projects.length}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#101914]/55">
                  Projects listed
                </p>
              </div>
            </div>
          </div>

          {/* Search and filters */}
          <div className="mb-8 border border-[#101914]/10 bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

              {/* Search */}
              <div className="relative min-w-0 flex-1">
                <Search
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8A1538]"
                />

                <input
                  ref={searchRef}
                  type="search"
                  value={search}
                  onChange={(event) =>
                    updateSearch(event.target.value)
                  }
                  placeholder="Search projects, clients, locations..."
                  aria-label="Search projects"
                  className="h-12 w-full border border-[#101914]/10 bg-[#F5F2EC]/60 pl-12 pr-11 text-sm text-[#101914] outline-none transition-colors placeholder:text-[#101914]/40 focus:border-[#8A1538] focus:bg-white"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => updateSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-[#101914]/50 transition-colors hover:text-[#8A1538]"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Category filter */}
              <div className="flex min-w-0 items-center gap-3 lg:w-auto">
                <SlidersHorizontal
                  size={17}
                  className="shrink-0 text-[#8A1538]"
                  aria-hidden="true"
                />

                <label
                  htmlFor="project-category"
                  className="sr-only"
                >
                  Filter by project category
                </label>

                <select
                  id="project-category"
                  value={activeCategory}
                  onChange={(event) =>
                    updateCategory(event.target.value)
                  }
                  className="h-12 min-w-0 flex-1 border border-[#101914]/10 bg-[#F5F2EC]/60 px-4 text-sm text-[#101914] outline-none transition-colors focus:border-[#8A1538] lg:min-w-[210px]"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === "All"
                        ? "All categories"
                        : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active filters and result count */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#101914]/10 pt-4">
              <p
                className="text-xs text-[#101914]/55"
                aria-live="polite"
              >
                Showing{" "}
                <span className="font-semibold text-[#101914]">
                  {firstResult}–{lastResult}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-[#101914]">
                  {filteredProjects.length}
                </span>{" "}
                projects
              </p>

              {(search || activeCategory !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                    setCurrentPage(1);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A1538] transition-colors hover:text-[#101914]"
                >
                  Clear filters
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Project cards */}
          {visibleProjects.length > 0 ? (
            <>
              <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
                {visibleProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={startIndex + index}
                    onOpen={openProject}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <ProjectPagination
                  currentPage={safePage}
                  totalPages={totalPages}
                  onChange={setCurrentPage}
                />
              )}
            </>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center border border-[#101914]/10 bg-white px-5 py-12 text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center bg-[#8A1538]/10 text-[#8A1538]">
                <Search size={23} />
              </div>

              <h3 className="font-display text-2xl font-medium tracking-tight">
                No projects found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-[#101914]/55">
                We couldn't find any projects matching your
                search. Try a different keyword or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                  setCurrentPage(1);
                }}
                className="mt-6 inline-flex min-h-11 items-center gap-2 bg-[#8A1538] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#6F102C]"
              >
                Reset filters
                <ArrowRight size={15} />
              </button>
            </div>
          )}

        </div>
      </section>

      {/* -------------------------------------------------
          CONTACT CTA
      ------------------------------------------------- */}

      <section className="pb-14 sm:pb-20 lg:pb-24">
        <div className="container-pigeon">
          <div className="relative isolate overflow-hidden bg-[#101914] text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_20%,rgba(138,21,56,0.55),transparent_55%)]"
            />

            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:p-14">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2BACB]">
                  Have a project in mind?
                </p>

                <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4vw,4rem)] font-medium leading-[1.08] tracking-[-0.045em]">
                  Let's build what comes next.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                  Connect with our team to discuss your
                  project requirements and explore how we
                  can support your next development.
                </p>
              </div>

              <Link
                href="/contact"
                className="group inline-flex min-h-14 w-full items-center justify-between gap-5 bg-[#F5F2EC] px-5 text-sm font-semibold text-[#101914] transition-colors hover:bg-white sm:w-fit"
              >
                Start a conversation

                <span className="flex h-9 w-9 items-center justify-center bg-[#8A1538] text-white transition-transform group-hover:translate-x-1">
                  <ArrowRight size={17} />
                </span>
              </Link>
            </div>

            <div className="flex flex-wrap justify-between gap-3 border-t border-white/15 px-6 py-5 text-[10px] font-medium uppercase tracking-[0.12em] text-white/55 sm:px-10 lg:px-14">
              <span>Pigeon Engineering</span>
              <span>
                Empowering People. Delivering Excellence.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Project details dialog */}
      <ProjectDetails
        project={selectedProject}
        dialogRef={dialogRef}
        onClose={closeProject}
      />
    </main>
  );
}

/* -------------------------------------------------------
   PROJECT CARD
------------------------------------------------------- */

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (
    project: Project,
    trigger: HTMLButtonElement
  ) => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group min-w-0">
      <button
        type="button"
        onClick={(event) =>
          onOpen(project, event.currentTarget)
        }
        aria-label={`View details of ${project.name}`}
        aria-haspopup="dialog"
        className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]"
      >
        {/* Image */}
        <div className="relative aspect-[16/11] overflow-hidden bg-[#DED9CF]">
          {!imageFailed ? (
            <Image
              src={project.image}
              alt={projectAlt(project)}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              loading={index < 3 ? "eager" : "lazy"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[#8A1538]/50">
              <FolderOpen size={38} strokeWidth={1.2} />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/35 via-transparent to-transparent" />

      

          {isReferenceImage(project) && (
            <span className="absolute bottom-4 left-4 text-[10px] font-medium text-white drop-shadow">
              Reference image
            </span>
          )}

          <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-[#F5F2EC] text-[#101914] transition-colors group-hover:bg-[#8A1538] group-hover:text-white">
            <ArrowUpRight size={19} />
          </span>
        </div>

        {/* Details */}
        <div className="border-b border-[#101914]/15 pb-5 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8A1538]">
              {project.category}
            </span>

            <span className="flex items-center gap-1.5 text-[10px] text-[#101914]/50">
              <MapPin size={12} />
              {project.location}
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl font-medium leading-tight tracking-[-0.035em] transition-colors group-hover:text-[#8A1538] sm:text-2xl">
            {project.name}
          </h3>

          <p className="mt-2 text-xs font-medium text-[#101914]/55">
            {project.subtitle}
          </p>

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#101914]/65">
            {project.description}
          </p>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#101914]/45">
              {project.client}
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A1538]">
              View project
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

/* -------------------------------------------------------
   PAGINATION
------------------------------------------------------- */

function ProjectPagination({
  currentPage,
  totalPages,
  onChange,
}: {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <nav
      aria-label="Project pages"
      className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-[#101914]/15 pt-6 sm:flex-row"
    >
      <p className="text-xs text-[#101914]/55">
        Page{" "}
        <span className="font-semibold text-[#101914]">
          {formatNumber(currentPage)}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-[#101914]">
          {formatNumber(totalPages)}
        </span>
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onChange(currentPage - 1)}
          aria-label="Previous page"
          className="flex h-10 w-10 items-center justify-center border border-[#101914]/15 text-[#101914] transition-colors hover:border-[#8A1538] hover:bg-[#8A1538] hover:text-white disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowLeft size={16} />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onChange(page)}
            aria-label={`Go to page ${page}`}
            aria-current={
              currentPage === page ? "page" : undefined
            }
            className={`flex h-10 min-w-10 items-center justify-center px-3 text-xs font-semibold transition-colors ${
              currentPage === page
                ? "bg-[#8A1538] text-white"
                : "border border-[#101914]/15 text-[#101914]/70 hover:border-[#8A1538] hover:text-[#8A1538]"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onChange(currentPage + 1)}
          aria-label="Next page"
          className="flex h-10 w-10 items-center justify-center border border-[#101914]/15 text-[#101914] transition-colors hover:border-[#8A1538] hover:bg-[#8A1538] hover:text-white disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </nav>
  );
}

/* -------------------------------------------------------
   PROJECT DETAIL DIALOG
------------------------------------------------------- */

function ProjectDetails({
  project,
  dialogRef,
  onClose,
}: {
  project: Project | null;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  onClose: () => void;
}) {
  function close() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          close();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-[1000px] overflow-y-auto border-0 bg-transparent p-0 text-[#101914] backdrop:bg-[#101914]/75 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="relative overflow-hidden bg-[#F5F2EC] shadow-2xl">
          <button
            type="button"
            onClick={close}
            autoFocus
            aria-label="Close project details"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F2EC] text-[#101914] shadow-md transition-colors hover:bg-[#8A1538] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1538]"
          >
            <X size={20} />
          </button>

          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[4/3] bg-[#DED9CF] md:aspect-auto md:min-h-[480px]">
              <Image
                src={project.image}
                alt={projectAlt(project)}
                fill
                sizes="(min-width: 768px) 500px, 100vw"
                className="object-cover"
              />

              {isReferenceImage(project) && (
                <span className="absolute bottom-4 left-4 bg-[#101914]/80 px-3 py-2 text-xs text-white">
                  Reference image
                </span>
              )}
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">
                {project.category}
              </p>

              <h2
                id="project-dialog-title"
                className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.05] tracking-[-0.05em]"
              >
                {project.name}
              </h2>

              <p className="mt-3 text-sm font-medium text-[#8A1538]">
                {project.subtitle}
              </p>

              <p className="mt-6 text-sm leading-7 text-[#101914]/70">
                {project.description}
              </p>

              <dl className="mt-7 divide-y divide-[#101914]/10 border-y border-[#101914]/10">
                <div className="grid grid-cols-[0.8fr_1.2fr] gap-3 py-4 text-sm">
                  <dt className="text-[#101914]/55">
                    Location
                  </dt>
                  <dd className="font-medium">
                    {project.location}
                  </dd>
                </div>

                <div className="grid grid-cols-[0.8fr_1.2fr] gap-3 py-4 text-sm">
                  <dt className="text-[#101914]/55">
                    Project association
                  </dt>
                  <dd className="font-medium">
                    {project.client}
                  </dd>
                </div>

                <div className="grid grid-cols-[0.8fr_1.2fr] gap-3 py-4 text-sm">
                  <dt className="text-[#101914]/55">
                    Category
                  </dt>
                  <dd className="font-medium">
                    {project.group}
                  </dd>
                </div>
              </dl>

              <Link
                href={`/contact?project=${encodeURIComponent(project.name)}`}
                onClick={close}
                className="mt-7 inline-flex min-h-12 w-fit items-center gap-4 bg-[#8A1538] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#6F102C]"
              >
                Enquire about this project
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
