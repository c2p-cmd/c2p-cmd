// Serves /llms.txt, built from the same data as the page.
import {
  about,
  education,
  focus,
  person,
  projects,
  research,
  stack,
  work,
} from "../data/site";

const body = `# ${person.name}

> Portfolio of ${person.name} (${person.fullName}), ${person.role}. ${about[0].title}.

${about[0].body}

## Focus

${focus.map((f) => `- ${f.area}: ${f.detail}`).join("\n")}

## Skills

${stack.map((s) => `- ${s.group}: ${s.items.join(", ")}`).join("\n")}

## Work

${work.map((w) => `- ${w.title}, ${w.company} (${w.duration})`).join("\n")}

## Education

${education.map((e) => `- ${e.degree}, ${e.uni}, ${e.location} (${e.year})`).join("\n")}

## Projects

${projects
  .map((p) => {
    const links = p.links.map((l) => `  - [${l.label}](${l.href})`);
    if (p.short)
      links.push(`  - [Short: ${p.short.title}](https://www.youtube.com/shorts/${p.short.id})`);
    return [`- ${p.title}: ${p.desc}`, ...links].join("\n");
  })
  .join("\n")}

## Research and publications

${research
  .map((r) => `- ${r.link ? `[${r.title}](${r.link})` : r.title} (${r.status}): ${r.desc}`)
  .join("\n")}

## Contact

- [Email](mailto:${person.email})
- [GitHub](${person.github})
- [LinkedIn](${person.linkedin})
`;

export const GET = () => new Response(body);
