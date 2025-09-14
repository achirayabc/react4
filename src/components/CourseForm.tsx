import { useState } from "react";
import { useCourseStore } from "../courseStore";

export default function CourseForm() {
  const addCourse = useCourseStore((s) => s.addCourse);

  const [form, setForm] = useState({
    code: "",
    nameTH: "",
    nameEN: "",
    credit: 0,
    teacher: "",
    grade: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "credit" ? Number(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCourse({ ...form, id: Date.now().toString() });
    setForm({ code: "", nameTH: "", nameEN: "", credit: 0, teacher: "", grade: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>เพิ่มรายวิชา</h3>
      <input name="code" placeholder="รหัสวิชา" value={form.code} onChange={handleChange}/>
      <input name="nameTH" placeholder="ชื่อวิชา (ไทย)" value={form.nameTH} onChange={handleChange}/>
      <input name="nameEN" placeholder="ชื่อวิชา (EN)" value={form.nameEN} onChange={handleChange}/>
      <input name="credit" type="number" placeholder="หน่วยกิต" value={form.credit} onChange={handleChange}/>
      <input name="teacher" placeholder="อาจารย์" value={form.teacher} onChange={handleChange}/>
      <input name="grade" placeholder="เกรด (A,B+...)" value={form.grade} onChange={handleChange}/>
      <button type="submit" className="add-btn">เพิ่ม</button>
    </form>
  );
}
