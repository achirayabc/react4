import { useCourseStore } from "../courseStore";

export default function CourseDrop() {
  const courses = useCourseStore((s) => s.courses);
  const droppedCourses = courses.filter(c=>c.dropped);

  return (
    <div className="card">
      <h3>รายวิชาที่ถอนแล้ว</h3>
      {droppedCourses.length===0 ? <p style={{textAlign:"center"}}>ยังไม่มีรายวิชาที่ถอน</p> :
      <ul>
        {droppedCourses.map(c=>(
          <li key={c.id} className="course-item">
            <div>
              <p>{c.code} - {c.nameTH}</p>
              <p style={{fontSize:"12px"}}>{c.credit} หน่วยกิต</p>
            </div>
          </li>
        ))}
      </ul>}
    </div>
  );
}
