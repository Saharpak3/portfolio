import ResumeRow from './ResumeRow'
export default function ProfileEn(){return <>
<div className="chapter-slot"><section id="about" className="chapter"><h2>About</h2>
<p>I build interactive interfaces with <strong>React</strong>, focusing on component architecture and translating designs into polished user experiences. My full-stack project experience includes <strong>Next.js</strong> and <strong>TypeScript</strong> on the frontend and <strong>Python</strong> on the server.</p>
<p className="story">Inspired by camera movement in 3D games, this portfolio uses <strong>Three.js</strong> to move the camera along a path as you scroll and adjust the viewing angle as you move the pointer.</p></section></div>
<div className="chapter-slot"><section id="experience" className="chapter"><h2>Experience</h2>
<ResumeRow title={<> Nick Andish · Frontend Developer </>}>
<small>January 2025 – February 2026</small>
<p>I owned frontend architecture, implementation and maintenance across three products at Nick Andish.</p>
<ul className="skills">
<li><strong>Factnegar</strong> — Built the entire React frontend, with access and refresh tokens, role-based views backed by the Context API, and useMemo to avoid repeated computations during rendering. Handled loading, request failures and permission changes throughout the UI.</li>
<li><strong>Nickara</strong> — Built reusable, responsive components from Figma designs with React and Tailwind CSS, and connected the interface to REST APIs with Axios.</li>
<li><strong>Internal business platform</strong> — Added dependent fields such as province and city, file uploads and validation. New create and edit forms reused the same renderer by specifying fields, rules and API endpoints in JSON.</li>
</ul>
</ResumeRow>

<ResumeRow title={<> Independent web development </>}>
<p>I design and build websites and web applications for clients. My work includes backend services with Supabase and data storage with PostgreSQL. Deployment varies by project. I’ve shipped sites on Vercel, on virtual private servers and through web hosting providers.</p>
</ResumeRow>

<ResumeRow title={<> Engineering practice </>}>
<div className="practice">
<div><h4>AI-assisted development</h4><p>I use AI tools to explore interface designs, compare implementation options and debug code.</p></div>
<div><h4>Review and release</h4><p>I review code against API contracts. For forms, I check validation, field-level errors and whether a failed request preserves user input.</p></div>
<div><h4>Professional interests</h4><p>My interests include interactive interfaces and AI in software development. Longer term, I am interested in human–robot interaction.</p></div>
</div>
</ResumeRow>

<ResumeRow title={<> Education & languages </>}>
<p>BSc in Computer Engineering, Islamic Azad University, West Tehran. Graduated in seven semesters with a GPA of 17.82/20.</p>

<small>October 2021 – February 2025</small>
<p>Web design courses at Tehran Institute of Technology, Narmak · 2021–2022<br/>Persian · Native | English · Professional working proficiency</p>
</ResumeRow>

<ResumeRow title={<> Skills & tools </>}>
<p className="tool-list" dir="ltr"><b>React</b> · <b>Next.js</b> · <b>TypeScript</b> · <b>Three.js</b> · JavaScript · HTML · CSS · Tailwind CSS · Bootstrap · Sass · MUI · Axios · Git · Figma · Postman · Supabase · PostgreSQL · Vercel</p>
</ResumeRow>
</section></div>
</>}
