export default function ResumeRow({title,children}){
  return <div className="resume-row">
    <div className="resume-heading"><h3>{title}</h3></div>
    <div className="resume-copy">{children}</div>
  </div>
}
