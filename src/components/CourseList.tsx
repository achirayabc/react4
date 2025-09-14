import { useCourseStore } from "../courseStore";
import DropButton from "./DropButton";

export default function CourseList() {
  const courses = useCourseStore((s) => s.courses);
  const activeCourses = courses.filter((c) => !c.dropped);

  const gradeMap: Record<string, number> = {
    A:4,"A-":3.7,"B+":3.3,B:3,"B-":2.7,"C+":2.3,C:2,"C-":1.7,D:1,F:0
  };

  const totalCredit = activeCourses.reduce((sum,c)=>sum+c.credit,0);
  const gpa = totalCredit===0 ? 0 : activeCourses.reduce((sum,c)=>sum+(gradeMap[c.grade]||0)*c.credit,0)/totalCredit;

  return (
    <div className="card">
      <h3>รายวิชาที่ลงทะเบียน</h3>
      {activeCourses.length===0 ? <p style={{textAlign:"center"}}>ยังไม่มีรายวิชา</p> :
      <ul>
        {activeCourses.map((c)=>(
          <li key={c.id} className="course-item">
            <div>
              <p>{c.code} - {c.nameTH}</p>
              <p style={{fontSize:"12px"}}>{c.credit} หน่วยกิต | เกรด: {c.grade}</p>
            </div>
            <DropButton id={c.id}/>
          </li>
        ))}
      </ul>}
      <p style={{textAlign:"center", fontWeight:"bold"}}>GPA: {gpa.toFixed(2)}</p>
    </div>
  );
}
