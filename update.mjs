import fs from "fs";
const file = "app/page.jsx";
let s = fs.readFileSync(file, "utf8");

function change(find, put) {
  const out = s.replace(find, m => put.replace("@@", () => m));
  if (out === s) { console.log("Not found:", String(find)); process.exit(1); }
  s = out;
}

if (s.includes("fetchProjects")) { console.log("Already updated."); process.exit(); }

change("me, projects,", "me, projects as saved,");
change('from "./data";', '@@\nimport { fetchProjects } from "./supabase";');
change("{ name, Icon = TbBrain }", "{ name, src, Icon = TbBrain }");
change('<Img sources={["png"', '<Img key={src || "local"} sources={src ? [src] : ["png"');
change("<Cover name={p.name}", "@@ src={p.image}");
change(/\{events\[p\.name\] && .*<\/span>\}/, '{p.event && <span className="badge"><TbTrophy /> {p.event}</span>}');
change(/const hacks = .*;/, `const [projects, setProjects] = useState(() => saved.map(p => ({ ...p, event: events[p.name] })));
  useEffect(() => { fetchProjects().then(list => list && setProjects(list)); }, []);
  const hacks = projects.filter(p => p.event);`);
change("!hackathonNames.includes(p.name)", "!p.event");

fs.writeFileSync(file, s);
console.log("page.jsx updated.");